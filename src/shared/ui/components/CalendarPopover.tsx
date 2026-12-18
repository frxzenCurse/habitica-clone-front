import { Popover } from "antd";
import type { ReactNode } from "react";
import type { Statistics } from "../../model";
import { ArrowDownOutlined, ArrowUpOutlined, CheckOutlined, CloseOutlined } from "@ant-design/icons";

interface CalendarPopoverProps {
  children: ReactNode,
  data: Statistics[],
}

export const CalendarPopover = ({ children, data }: CalendarPopoverProps) => {

  const content = (
    <div className="flex flex-col gap-3 max-h-72 min-w-64 overflow-y-auto">
      {data.map((item, index) => 
        <div key={index} className="pt-1 border-t border-mist-600">
          <div className="max-w-64 truncate">
            <b>Название: </b>
            {item.title}
          </div>
          <div>
            <b>Тип задачи: </b>
            {item.type === 'habit' ? 'Привычка' : item.type === 'daily' ? 'Ежедневная задач' : 'Задача'}
          </div>
          <div>
            <b>Результат: </b>
            {item.type === 'habit' ? 
              <span>
                +{item.scoreUp} <ArrowUpOutlined style={{ color: 'green'}} />
                {" "}|{" "} 
                -{item.scoreDown} <ArrowDownOutlined style={{ color: 'red' }} />
                </span>
              :
              <span>
                {item.completed ?
                  <>Выполнено <CheckOutlined style={{ color: 'green'}} /></>
                  :
                  <>Не выполнено <CloseOutlined style={{ color: 'red' }} /></>
                }
              </span>
            }
          </div>
        </div>
      )}
    </div>
  );

  return (
    <Popover content={content} title="Активность">
      {children}
    </Popover>
  )
}
