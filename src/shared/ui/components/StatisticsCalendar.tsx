import { Calendar, type CalendarProps } from "antd"
import type { Dayjs } from "dayjs";
import type { Statistics } from "../../model";
import { CalendarPopover } from "./CalendarPopover";

interface StatisticsCalendarProps {
  data: Statistics[]
}

const greenShades: Record<number, string> = {
  1: 'bg-green-100',
  2: 'bg-green-200',
  3: 'bg-green-300',
  4: 'bg-green-400',
  5: 'bg-green-500',
  6: 'bg-green-600',
  7: 'bg-green-700',
  8: 'bg-green-800',
};

const redShades: Record<number, string> = {
  1: 'bg-red-100',
  2: 'bg-red-200',
  3: 'bg-red-300',
  4: 'bg-red-400',
  5: 'bg-red-500',
  6: 'bg-red-600',
  7: 'bg-red-700',
  8: 'bg-red-800',
};

const getCellData = (value: Dayjs, statistics: Record<string, Statistics[]>) => {
  const date = value.format('YYYY-MM-DD')
  let cellData: { scoreUp: number, scoreDown: number, data: Statistics[] } = {
    scoreUp: 0,
    scoreDown: 0,
    data: [],
  };

  if (statistics[date]) {
    statistics[date].forEach(item => {
      if (item.type === 'habit') {
        cellData.scoreUp += item.scoreUp
        cellData.scoreDown += item.scoreDown
      } else {
        if (item.completed) {
          cellData.scoreUp++
        } else {
          cellData.scoreDown++
        }
      }
    })
    cellData.data = statistics[date]
  }
  
  return cellData;
};

function mapStatistics(data: Statistics[]) {
  return data.reduce((acc, item) => {
    if (acc[item.date]) {
      acc[item.date].push(item)
    } else {
      acc[item.date] = [item]
    }

    return acc;
  }, {} as Record<string, Statistics[]>)
}

export const StatisticsCalendar = ({ data }: StatisticsCalendarProps) => {
  const statistics = mapStatistics(data)
  console.log(statistics)
  const dateCellRender = (value: Dayjs) => {
    const cellData = getCellData(value, statistics);

    if (cellData.data.length) {
      const total = cellData.scoreUp + cellData.scoreDown
      const upRate = Math.round(cellData.scoreUp / total * 100)
      const downRate = 100 - upRate
      const upLevel = Math.min(Math.max(cellData.scoreUp, 1), 8);
      const downLevel = Math.min(Math.max(cellData.scoreDown, 1), 8);

      return (
        <CalendarPopover data={cellData.data}>
          <div className="w-full h-full">
            <div
              style={{ height: `${upRate}%` }}
              className={`w-full ${greenShades[upLevel]}`}
            />
            <div 
              style={{ height: `${downRate}%` }}
              className={`w-full ${redShades[downLevel]}`}
            />
          </div>
        </CalendarPopover>
      );
    }
    return null;
  };

  const cellRender: CalendarProps<Dayjs>['cellRender'] = (current, info) => {
    if (info.type === 'date') {
      return dateCellRender(current);
    }

    return info.originNode;
  };

  return (
    <Calendar cellRender={cellRender} />
  )
}
