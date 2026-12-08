import { useMemo } from "react";
import type { Task } from "../../../shared/model";

export const useTaskNavigation = (tasks: Task[] | undefined, search: string, selectedTags: string[]) => {

  const filteredTasks = useMemo(() => {

    if (!tasks) return []

    if (selectedTags.length) {
      return tasks.filter(item => item.tags.find(tag => selectedTags.includes(tag.name)))
    }

    return tasks;
  }, [selectedTags, tasks])

  const searchedTasks = useMemo(() => {
    if (search) {
      return filteredTasks.filter(item => item.title.toLowerCase().includes(search.toLowerCase()))
    }

    return filteredTasks;
  }, [filteredTasks, search])

  return searchedTasks;
}