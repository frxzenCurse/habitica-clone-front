import type { Task, TaskForm, Statistics } from "../../model";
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
    getUserTasksStatistics: builder.query<Statistics[], void>({
      query: () => ({
        url: ENPOINTS.GET_USER_TASKS_STATISTICS
      }),
      providesTags: ['Statistics']
    }),
    createTask: builder.mutation<void, TaskForm>({
      query: (taskForm) => ({
        url: ENPOINTS.TASK_ROUTE,
        method: 'POST',
        data: taskForm,
      }),
      invalidatesTags: ['Task']
    }),
    updateTask: builder.mutation<Task, Task>({
      query: (updatedTask) => ({
        url: ENPOINTS.TASK_ROUTE + updatedTask.id,
        method: 'PUT',
        data: updatedTask,
      }),
      async onQueryStarted(updatedTask, { dispatch, queryFulfilled }) {
        try {
          const { data: task } = await queryFulfilled;
          dispatch(
            taskApi.util.updateQueryData('getUserTasks', undefined, (draft) => {
              return draft.map(item => {
                if (item.id === updatedTask.id) {
                  return task
                }
                return item
              })
            })
          );
        } catch(e) {
          console.error(e)
        }
      },
      invalidatesTags: ['Statistics'],
    }),
    deleteTask: builder.mutation<void, number>({
      query: (id) => ({
        url: ENPOINTS.TASK_ROUTE + id,
        method: 'DELETE',
      }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          taskApi.util.updateQueryData('getUserTasks', undefined, (draft) => {
            return draft.filter(item => item.id !== id)
          })
        )

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      invalidatesTags: ['Statistics'],
    }),
    scoreTask: builder.mutation<Task, {id: number, direction: 'up' | 'down'}>({
      query: ({id, direction}) => ({
        url: `task/${id}/score/${direction}`,
        method: 'POST'
      }),
      async onQueryStarted({ id, direction }, { dispatch, queryFulfilled }) {
        try {
          const { data: task } = await queryFulfilled;
          dispatch(
            taskApi.util.updateQueryData('getUserTasks', undefined, (draft) => {
              return draft.map(item => {
                if (item.id === id) {
                  return task
                }
                return item
              })
            })
          );
        } catch(e) {
          console.error(e)
        }
      },
      invalidatesTags: ['Statistics'],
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
  useGetUserTasksStatisticsQuery,
} = taskApi;