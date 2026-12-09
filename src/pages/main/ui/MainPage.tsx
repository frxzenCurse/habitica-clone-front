import { useState } from "react";
import { useGetUserTasksQuery } from "../../../shared/api";
import { ErrorBoundary, Navigation, TaskModal, TasksTable } from "../../../shared/ui";
import { useTaskNavigation } from "../model/useTaskNavigation";

export function MainPage() {

  const { data: tasks } = useGetUserTasksQuery()
  const [search, setSearch] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const searchedTasks = useTaskNavigation(tasks, search, selectedTags);

  return (
    <ErrorBoundary>
      <Navigation 
        search={search}
        onChange={value => setSearch(value)}
        selectedTags={selectedTags}
        onSelectChange={values => setSelectedTags(values)}
      />
      <TasksTable data={searchedTasks} />
      <TaskModal />
    </ErrorBoundary>
  )
}
