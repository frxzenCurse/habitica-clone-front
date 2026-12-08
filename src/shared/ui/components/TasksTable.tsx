import { Col, Row } from "antd"
import type { Task, TaskTypes } from "../../model"
import { TasksColumn } from "./TasksColumn"

const columns = [
  {
    title: 'Привычки',
    type: 'habit',
    placeholder: 'Добавить привычку',
    activeKey: 'all',
    tabs: [
      {
        key: 'all',
        label: 'Все',
      },
      {
        key: 'up',
        label: 'Полезные',
      },
      {
        key: 'down',
        label: 'Вредные',
      },
    ],
  },
  {
    title: 'Ежедневные дела',
    type: 'daily',
    placeholder: 'Добавить ежедневное дело',
    activeKey: 'current',
    tabs: [
      {
        key: 'all',
        label: 'Все',
      },
      {
        key: 'current',
        label: 'Текущие',
      },
      {
        key: 'others',
        label: 'Прочие',
      },
    ],
  },
  {
    title: 'Задачи',
    type: 'todo',
    placeholder: 'Добавить задачу',
    activeKey: 'active',
    tabs: [
      {
        key: 'active',
        label: 'Активные',
      },
      {
        key: 'completeBefore',
        label: 'С датой',
      },
      {
        key: 'completed',
        label: 'Сделанные',
      },
    ],
  },
]

interface TasksTableProps {
  data: Task[] 
}

function mapTasks(tasks: Task[]) {
  return {
    todo: tasks.filter(item => item.type === 'todo'),
    daily: tasks.filter(item => item.type === 'daily'),
    habit: tasks.filter(item => item.type === 'habit'),
  }
}

export const TasksTable = ({ data }: TasksTableProps) => {
  console.log(data)
  const tasks: Record<string, Task[]> = mapTasks(data)

  return (
    <Row gutter={24} style={{marginTop: '32px'}}>
      {columns.map(item =>
        <Col span={8} key={item.type}>
          <TasksColumn 
            placeholder={item.placeholder}
            data={tasks[item.type]}
            type={item.type as TaskTypes}
            title={item.title}
            items={item.tabs}
            initialActiveKey={item.activeKey}
            // onReorder={handleColumnReorder}
          />
        </Col>
      )}
    </Row>
  )
}
