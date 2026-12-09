import { Button, Form, Input, type FormProps } from "antd"
import TextArea from "antd/es/input/TextArea"
import Title from "antd/es/typography/Title"
import { useAppDispatch } from "../../lib"
import { closeModal, type Task, type TaskForm, type TaskTypes } from "../../model"
import { TodoModalBody } from "./TodoModalBody"
import { useCreateTaskMutation, useDeleteTaskMutation, useGetUserTagsQuery, useUpdateTaskMutation } from "../../api"
import { HabitModalBody } from "./HabitModalBody"
import { DailyModalBody } from "./DailyModalBody"
import { useEffect } from "react"
import { RequestContainer } from "./RequestContainer"
import { mapTaskToForm } from "../../helpers"
import dayjs from "dayjs"

interface TaskModalContainerProps {
  data: null | Task,
  type: string,
  taskType: TaskTypes,
}

const modalInfo: Record<TaskTypes, Record<string, string>> = {
  todo: {
    create: 'Создать задачу',
    update: 'Изменить задачу',
  },
  daily: {
    create: 'Создать ежедневное дело',
    update: 'Изменить ежедневное дело',
  },
  habit: {
    create: 'Создать привычку',
    update: 'Изменить привычку',
  },
}

const daysOfWeek: Record<number, string> = {
  0: 'SUNDAY',
  1: 'MONDAY',
  2: 'TUESDAY',
  3: 'WEDNESDAY',
  4: 'THURSDAY',
  5: 'FRIDAY',
  6: 'SATURDAY',
}

export const TaskModalContainer = ({ data, type, taskType}: TaskModalContainerProps) => {

  const dispatch = useAppDispatch()
  const { data: tags } = useGetUserTagsQuery()
  const [createTask, { isLoading: isUpdateLoading, error: updateError }] = useCreateTaskMutation()
  const [updateTask, { isLoading: isCreateLoading, error: createError }] = useUpdateTaskMutation()
  const [deleteTask, { isLoading: isDeleteLoading, error: deleteError }] = useDeleteTaskMutation()
  const [form] = Form.useForm();

  let isLoading = isUpdateLoading || isCreateLoading || isDeleteLoading
  let error = updateError || createError || deleteError

  const onFinish: FormProps<TaskForm>['onFinish'] = (values) => {
    console.log(values)
    const form = updateTaskForm({...values, type: taskType})
    if (data) {
      const dto = mapTaskToForm(data)
      updateTask({...dto, ...form})
    } else {
      createTask({...form})
    }
  };

  function updateTaskForm(form: TaskForm) {
    // when user select frequency MONTHLY, we set repeat, weekOfMonth/dayOfMonth based on startDate
    if (form.type === 'daily' && form.repeatsOn) {
      const startDate = dayjs(form.startDate)

      if (form.repeatsOn === 'weekOfMonth') {
        form.repeat = [daysOfWeek[startDate.day()]]
        form.weekOfMonth = Math.ceil(startDate.date() / 7.0) - 1
        form.dayOfMonth = undefined
      } else {
        form.dayOfMonth = startDate.date()
        form.weekOfMonth = undefined
      }
    }

    return form
  }

  function onDelete() {
    if (data) {
      deleteTask(data.id)
    }
  }

  useEffect(() => {
    if (data) {
      form.setFieldsValue(data)
    }
  }, [data])


  return (
    <div className="rounded-2xl overflow-hidden">
      <RequestContainer isLoading={isLoading} error={error}>
        <Form
          name="basic"
          form={form}
          onFinish={onFinish}
          autoComplete="off"
        >
          <div className="p-5 bg-orange-500">
            <div className="flex items-center justify-between">
              <Title level={5}>{type === 'update' ? modalInfo[taskType].update : modalInfo[taskType].create}</Title>
              <div className="flex items-center gap-3">
                <Button type="link" onClick={() => dispatch(closeModal())}>Отмена</Button>
                {type === 'update' &&
                  <Form.Item label={null} style={{marginBottom: 0}}>
                    <Button type="primary" htmlType="submit">
                      Сохранить
                    </Button>
                  </Form.Item>}
              </div>
            </div>
            <div className="mt-3">
              <div className="text-base">
                Заголовок*
              </div>
              <div className="mt-3">
                <Form.Item
                  name="title"
                  rules={[{ required: true, message: 'Please input your task title!' }]}
                >
                  <Input name="title" />
                </Form.Item>
              </div>
            </div>
            <div className="mt-3">
              <div className="text-base">
                Заметки
              </div>
              <div className="mt-3">
                <Form.Item
                  name="description"
                  rules={[{ required: false }]}
                >
                  <TextArea rows={4} />
                </Form.Item>
              </div>
            </div>
          </div>
          <div className="p-5 bg-white">
            {taskType === 'habit' ?
              <HabitModalBody 
                tags={tags ? tags : []} 
                actionType={type}
                onDelete={onDelete}
              />
              : taskType === 'daily' ?
              <DailyModalBody 
                tags={tags ? tags : []} 
                actionType={type}
                onDelete={onDelete}
                form={form}
                startDate={data?.type === 'daily' ? data.startDate : null}
                initialChecklist={data?.type === 'todo' ? data.checklist : {}}
              />
              :
              <TodoModalBody 
                tags={tags ? tags : []} 
                actionType={type}
                onDelete={onDelete}
                initialChecklist={data?.type === 'todo' ? data.checklist : {}}
              />
            }
          </div>
        </Form>
      </RequestContainer>
    </div>
  )
}
