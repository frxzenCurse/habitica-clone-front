import { CarryOutOutlined, CheckCircleOutlined, IssuesCloseOutlined } from "@ant-design/icons"
import type { TaskTypes } from "../../model"
import type React from "react"

interface TaskColumnInfoProps {
  type: TaskTypes,
  ref: React.RefObject<HTMLDivElement | null>,
}

const info: Record<TaskTypes, {title: string, text: string, icon: React.JSX.Element}> = {
  todo: {
    title: "Это ваши Задачи",
    text: "Задачи могут быть выполнены только один раз. Добавьте списки вашим задачам, чтобы увеличить их награду.",
    icon: <CheckCircleOutlined style={{ fontSize: '36px'}} />,
  },
  daily: {
    title: "Это ваши Ежедневные дела",
    text: "Ежедневные дела повторяются регулярно. Настройте расписание, которое вам подходит лучше всего!", 
    icon: <CarryOutOutlined style={{ fontSize: '36px'}} />,
  },
  habit: {
    title: "Это ваши Привычки",
    text: "Привычки не привязаны к жесткому графику. Вы можете отмечать их по нескольку раз в день.",
    icon: <IssuesCloseOutlined style={{ fontSize: '36px'}} />,
  },
}

export const TaskColumnInfo = ({ type, ref }: TaskColumnInfoProps) => {
  return (
    <div ref={ref} className="absolute bottom-5 right-3 left-3 flex flex-col items-center">
      <div>
        {info[type].icon}
      </div>
      <div className="mt-3 text-2xl">
        {info[type].title}
      </div>
      <div className="mt-3 text-base px-6 text-center">
        {info[type].text}
      </div>
    </div>
  )
}
