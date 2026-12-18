import { Button, Checkbox, Dropdown } from "antd"
import { openModal, type Task } from "../../model"
import { DeleteOutlined, EditOutlined, ForwardFilled, MinusCircleOutlined, MoreOutlined, PlusCircleOutlined } from "@ant-design/icons"
import { useAppDispatch } from "../../lib"
import { useDeleteTaskMutation, useScoreTaskMutation, useUpdateTaskMutation } from "../../api"
import { RequestContainer } from "./RequestContainer"
import { TodoItemBottom } from "./TodoItemBottom"
import { Tags } from "./Tags"
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TaskChecklist } from "./TaskChecklist"

interface TaskItemProps {
  item: Task,
  isDragDisabled: boolean
}

export const TaskItem = ({ item, isDragDisabled }: TaskItemProps) => {

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: item.id, 
    disabled: isDragDisabled,
    animateLayoutChanges: () => false, 
  });
  const dispatch = useAppDispatch()
  const [updateTask] = useUpdateTaskMutation()
  const [scoreTask, { isLoading, error }] = useScoreTaskMutation()
  const [deleteTask] = useDeleteTaskMutation()

  const items = [
    {
      key: 'update',
      label: 'Изменить',
      icon: <EditOutlined />,
      onClick: () => {
        const modalData = {
          type: 'update',
          taskType: item.type,
          data: item,
        }

        dispatch(openModal(modalData))
      },
    },
    {
      key: 'delete',
      label: 'Удалить',
      icon: <DeleteOutlined />,
      danger: true,
      onClick: () => {
        deleteTask(item.id)
      },
    }
  ];

  function onChange(completed: boolean) {
    scoreTask({
      id: item.id,
      direction: completed ? 'up' : 'down'
    })
  }

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition: isDragging ? undefined : transition,
    opacity: isDragging ? 0.6 : 1,
    zIndex: isDragging ? 100 : 1,
    cursor: isDragDisabled ? 'default' : isDragging ? 'grabbing' : 'grab',
    boxShadow: isDragging ? '0 8px 16px rgba(0,0,0,0.12)' : '0 1px 2px rgba(0,0,0,0.05)',
    userSelect: 'none',
  };

  let isCompleted = false

  if (item.type !== 'habit' && item.completed || item.type === 'daily' && !item.isDue) {
    isCompleted = true
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <RequestContainer isLoading={isLoading} error={error}>
        <div className='flex rounded-lg overflow-hidden min-h-16 relative container'>
          <div className={`py-4 px-2 ${isCompleted ? 'bg-gray-500' : 'bg-orange-500'}`}>
            {item.type === 'habit' ?
              <div className={item.up ? '' : 'opacity-60 pointer-events-none'}>
                <Button
                  type="primary" 
                  shape="circle" 
                  variant="filled"
                  icon={<PlusCircleOutlined />}
                  onClick={() => scoreTask({id: item.id, direction: 'up'})}
                />
              </div>
              :
              <div className="w-6 h-6">
                <Checkbox 
                  className="stretch-checkbox"
                  checked={item.completed}
                  onChange={e => onChange(e.target.checked)} 
                />
              </div>
            }
          </div>
          <div className="p-4 bg-white w-full relative">
            <h6 className="text-xl">{item.title}</h6>
            {item.description &&
              <p className="text-sm mt-2.5">{item.description}</p>}
            {item.type !== 'habit' &&
              <TaskChecklist 
                checklist={item.checklist}
                collapseChecklist={item.collapseChecklist}
                onCollapse={value => updateTask({...item, collapseChecklist: value})}
                onChange={checklist => updateTask({...item, checklist})}
              />}
            {item.type == 'daily' ?
              <div className="mt-2.5 flex justify-end items-center">
                <div className="flex items-center">
                  <ForwardFilled />
                  <span className="ml-0.5">
                    {item.streak}
                  </span>
                </div>
                <div className="ml-2">
                  <Tags tags={item.tags} />
                </div>
              </div>
              : item.type == 'habit' && (item.up || item.down) ?
              <div className="mt-2.5 flex justify-end">
                <div className="flex items-center">
                  <ForwardFilled />
                  <span>
                    {item.up && item.down ?
                      <>{item.counterUp > 0 && '+'}{item.counterUp} | {item.counterDown > 0 && '-'}{item.counterDown}</>
                      :
                      <>
                        {item.up && item.counterUp}
                        {item.down && item.counterDown}
                      </>
                    }
                  </span>
                </div>
                <div className="ml-2">
                  <Tags tags={item.tags} />
                </div>
              </div>
              : item.type == 'todo' && (item.completeBefore || item.tags.length) ?
                <TodoItemBottom date={item.completeBefore} tags={item.tags} />
              :
              null
            }
            <Dropdown
              menu={{
                items,
                style: { width: 215, padding: '6px 0' },
              }}
              trigger={['click']}
              placement="bottomRight"
            >
              <div 
                className="absolute top-1 right-1 cursor-pointer w-4 h-4 flex items-center justify-center"
              >
                <MoreOutlined />
              </div>
            </Dropdown>
          </div>
          {item.type === 'habit' ?
            <div className="py-4 px-2 bg-orange-500">
              <div className={item.down ? '' : 'opacity-60 pointer-events-none'}>
                <Button
                  type="primary" 
                  shape="circle" 
                  variant="filled"
                  icon={<MinusCircleOutlined />}
                  onClick={() => scoreTask({id: item.id, direction: 'down'})}
                />
              </div>
            </div>
            :
            null
          }
        </div>
      </RequestContainer>
    </div>
  )
}