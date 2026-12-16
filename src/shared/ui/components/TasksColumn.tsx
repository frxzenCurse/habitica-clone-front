import { Input, Tabs } from "antd";
import type { Task, TaskForm, TaskTypes } from "../../model";
import { TaskItem } from "./TaskItem";
import Title from "antd/es/typography/Title";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useCreateTaskMutation, useReorderTasksMutation } from "../../api";
import { RequestContainer } from "./RequestContainer";
import dayjs from "dayjs";
import { TaskColumnInfo } from "./TaskColumnInfo";
import { AnimatePresence, motion } from "framer-motion";
import { closestCenter, DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { restrictToVerticalAxis, restrictToParentElement } from '@dnd-kit/modifiers';

interface TabItem {
  key: string,
  label: string,
}

interface TasksColumnProps {
  placeholder: string,
  data: Task[],
  title: string,
  items: TabItem[],
  initialActiveKey: string,
  type: TaskTypes,
}

export const TasksColumn = ({ placeholder, data, title, items, initialActiveKey, type }: TasksColumnProps) => {
  const infoRef = useRef<HTMLDivElement | null>(null)
  const tasksRef = useRef<HTMLDivElement | null>(null)
  const [showInfo, setShowInfo] = useState(true)
  const [isFocused, setIsFocused] = useState(false)
  const [value, setValue] = useState('')
  const [activeTab, setActiveTab] = useState(initialActiveKey)
  const [createTask, { error, isLoading }] = useCreateTaskMutation()
  const [reorderTasks, { isLoading: isReorderLoading }] = useReorderTasksMutation()
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    })
  );

  const isDragDisabled = initialActiveKey !== activeTab && activeTab !== 'all';

  const filteredData = useMemo(() => {

    if (activeTab === 'active') {
      return data.filter(item => item.type === 'todo' && !item.completed)
    }
    if (activeTab === 'completeBefore') {
      return data.filter(item => item.type === 'todo' && item.completeBefore && !item.completed)
    }
    if (activeTab === 'completed') {
      return data.filter(item => item.type === 'todo' && item.completed)
    }

    if (activeTab === 'current') {
      return data.filter(item => item.type === 'daily' && item.isDue && !item.completed)
    }
    if (activeTab === 'others') {
      return data.filter(item => item.type === 'daily' && (!item.isDue || item.completed))
    }

    if (activeTab === 'up') {
      return data.filter(item => item.type === 'habit' && item.up)
    }
    if (activeTab === 'down') {
      return data.filter(item => item.type === 'habit' && item.down)
    }

    return data;
  }, [activeTab, data, items])

  const handleDragEnd = (event: DragEndEvent) => {
    if (isDragDisabled) return;

    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = data.findIndex((item) => item.id === active.id);
      const newIndex = data.findIndex((item) => item.id === over.id);
      const reorderedTasks = arrayMove(data, oldIndex, newIndex);
      const taskIds = reorderedTasks.map((item) => item.id);

      reorderTasks({type, taskIds})
    }
  };

  async function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && value) {
      const newTask: TaskForm = {
        title: value,
        type: type,
      }

      if (newTask.type === 'daily') {
        newTask.startDate = dayjs().format('YYYY-MM-DD')
      }

      try {
        await createTask(newTask).unwrap()
        setValue('')
      } catch(e) {
        console.log(e)
      }
    }
  }

  useEffect(() => {
    if (!tasksRef.current) return;
    if (!infoRef.current) return;
    const offset = infoRef.current.offsetTop

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.height > offset) {
          setShowInfo(false)
        } else {
          setShowInfo(true)
        }
      }
    });

    observer.observe(tasksRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <RequestContainer isLoading={isLoading} error={error}>
      <>
        <div className="flex justify-between items-center">
          <Title level={5}>
            {title} 
            {filteredData.length ?
              <span className="inline-block w-6 h-6 text-center bg-sky-600 ml-1 rounded-xl text-white"> {filteredData.length}</span>
              :
              null
            }
          </Title>
          <Tabs
            size="small"
            items={items} 
            onChange={key => setActiveTab(key)} 
            defaultActiveKey={initialActiveKey}
          />
        </div>
        <div className="bg-gray-300 p-4 relative" style={{minHeight: '600px'}}>
          <div>
            <Input 
              name="addTask" 
              placeholder={placeholder}
              value={value}
              onChange={e => setValue(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              onKeyDown={onKeyDown}
            />
            <AnimatePresence initial={false}>
              {isFocused ?
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1}}
                  exit={{ height: 0, opacity: 0.5 }}
                >
                  <div className="text-lg mt-1.5">
                    <span className="font-bold">Подсказка: </span>
                    если хотите добавить задачу, введите название задачи и нажмите кнопку "Enter"
                  </div>
                </motion.div>
                :
                null
              }
            </AnimatePresence>
          </div>
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
            modifiers={[restrictToVerticalAxis, restrictToParentElement]}
          >
            <SortableContext items={data} strategy={verticalListSortingStrategy}>
              <div ref={tasksRef} className="flex flex-col gap-1 mt-4">
                {filteredData.map(item => 
                  <TaskItem 
                    key={item.id} 
                    item={item} 
                    isDragDisabled={isDragDisabled || isReorderLoading}
                  />
                )}
              </div>
            </SortableContext>
          </DndContext>
          {showInfo &&
            <TaskColumnInfo ref={infoRef} type={type} />}
        </div>
      </>
    </RequestContainer>
  )
}
