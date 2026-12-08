import dayjs from "dayjs"
import type { Tag } from "../../model"
import { CalendarOutlined } from "@ant-design/icons"
import { Tags } from "./Tags"

interface TodoItemBottomProps {
  date: string | null,
  tags: Tag[],
}

export const TodoItemBottom = ({ date, tags }: TodoItemBottomProps) => {

  let dateState = !date ? null : dayjs().isSame(date, 'day') ? 'today' : dayjs().isAfter(date, 'day') ? 'past' : 'future'

  return (
    <div className="flex justify-between mt-2.5">
      <div>
        {dateState ? 
          <div className="flex gap-1.5">
            <div>
              <CalendarOutlined style={{ color: dateState === 'past' ? 'red' : '' }} />
            </div>
            {dateState === 'today' ?
              <div className="text-sm">
                Сегодня
              </div>
              : dateState === 'past' ?
              <div className="text-sm text-red-600">{date}</div>
              :
              <div className="text-sm">
                {date}
              </div>
            }
          </div>
          :
          null
        }
      </div>
      <Tags tags={tags} />
    </div>
  )
}
