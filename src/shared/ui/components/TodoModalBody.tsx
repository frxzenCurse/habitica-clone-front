import { Button, DatePicker, Form } from "antd"
import dayjs from "dayjs"
import type { Tag } from "../../model"
import { TagsSelect } from "./TagsSelect"
import { FormChecklist } from "./FormChecklist"

interface TodoModalBodyProps {
  tags: Tag[],
  actionType: string,
  onDelete: () => void,
  initialChecklist: Record<string, boolean>
}

export const TodoModalBody = ({ tags, actionType, onDelete, initialChecklist }: TodoModalBodyProps) => {

  return (
    <>
      <div>
        <div className="mb-6">
          <FormChecklist initialChecklist={initialChecklist} />
        </div>
        <div className="text-base">
          Выполнить до
        </div>
        <div className="mt-3">
          <Form.Item
            name="completeBefore"
            getValueProps={(value) => ({
              value: value ? dayjs(value) : undefined,
            })}
            normalize={(value) => (value ? value.format('YYYY-MM-DD') : undefined)}
          >
            <DatePicker style={{width: '100%'}} placeholder="" />
          </Form.Item>
        </div>
      </div>
      <div className="mt-3">
        <div className="text-base">
          Теги
        </div>
        <div className="mt-3">
          <TagsSelect tags={tags} />
        </div>
      </div>
      <div className="mt-3 flex justify-center">
        {actionType === 'update' ?
          <Button type="primary" danger onClick={onDelete}>
            Удалить задачу
          </Button>
          :
          <Form.Item label={null}>
            <Button type="primary" htmlType="submit">
              Создать
            </Button>
          </Form.Item>
        }
      </div>
    </>
  )
}
