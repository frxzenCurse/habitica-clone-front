import { useGetUserTasksStatisticsQuery } from "../../../shared/api"
import { getFromLocalStorage } from "../../../shared/helpers"
import { ErrorBoundary, StatisticsCalendar } from "../../../shared/ui"

export const StatisticsPage = () => {
  const token = getFromLocalStorage('access_token')
  const { data: statistics } = useGetUserTasksStatisticsQuery(undefined, {
    skip: !token,
  })

  return (
    <ErrorBoundary>
      {statistics && 
        <StatisticsCalendar data={statistics} />}
    </ErrorBoundary>
  )
}
