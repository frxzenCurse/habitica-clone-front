import type { Task, TaskForm } from "../../model";
import { ENPOINTS } from "../service/endpoints";
import type { ReorderRequest } from "../types";
import { rtkApi } from "./rtkApi";


export const taskApi = rtkApi.injectEndpoints({
  endpoints: builder => ({
    getUserTasks: builder.query<Task[], void>({
      query: () => ({
        url: ENPOINTS.GET_USER_TASKS
      }),
      providesTags: ['Task']
    }),
    createTask: builder.mutation<void, TaskForm>({
      query: (taskForm) => ({
        url: ENPOINTS.TASK_ROUTE,
        method: 'POST',
        data: taskForm,
      }),
      invalidatesTags: ['Task']
    }),
    updateTask: builder.mutation<void, TaskForm>({
      query: (taskForm) => ({
        url: ENPOINTS.TASK_ROUTE + taskForm.id,
        method: 'PUT',
        data: taskForm,
      }),
      async onQueryStarted(taskForm, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          taskApi.util.updateQueryData('getUserTasks', undefined, (draft) => {
            const task = draft.find(item => item.id === taskForm.id)

            // for (const [key, value] in Object.entries(taskForm)) {
            //   task[key] = value
            // }
            // if (task) {
            //   task = {...task, ...taskForm}
            // }

            // console.log(task)
            console.log(draft)
            // taskForm.id
          })
        )

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      // invalidatesTags: ['Task']
    }),
    deleteTask: builder.mutation<void, number>({
      query: (id) => ({
        url: ENPOINTS.TASK_ROUTE + id,
        method: 'DELETE',
      }),
      invalidatesTags: ['Task']
    }),
    scoreTask: builder.mutation<void, {id: number, direction: string}>({
      query: ({id, direction}) => ({
        url: `task/${id}/score/${direction}`,
        method: 'POST'
      }),
      invalidatesTags: ['Task']
    }),
    reorderTasks: builder.mutation<void, ReorderRequest>({
      query: ({ taskIds }) => ({
        url: ENPOINTS.REORDER_TASKS,
        method: 'PATCH',
        data: { taskIds },
      }),
      async onQueryStarted({ type, taskIds }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          taskApi.util.updateQueryData('getUserTasks', undefined, (draft) => {
            const newPositions = new Map<number, number>();
            taskIds.forEach((id, index) => {
              newPositions.set(id, index);
            });

            draft.forEach((task) => {
              if (task.type === type && newPositions.has(task.id)) {
                task.position = newPositions.get(task.id)!;
              }
            });

            draft.sort((a, b) => a.position - b.position);
          })
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    })
  })
})

export const { 
  useCreateTaskMutation, 
  useDeleteTaskMutation, 
  useUpdateTaskMutation, 
  useGetUserTasksQuery,
  useScoreTaskMutation,
  useReorderTasksMutation,
} = taskApi;