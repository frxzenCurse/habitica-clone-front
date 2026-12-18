import { Button, Checkbox, Form, Select } from "antd"
import type { Tag } from "../../model"
import { TagsSelect } from "./TagsSelect"

interface HabitModalBodyProps {
  tags: Tag[],
  actionType: string,
  onDelete: () => void,
}

const frequencies = [
  {
    value: 'daily',
    label: 'ежедневно',
  },
  {
    value: 'weekly',
    label: 'еженедельно',
  },
  {
    value: 'monthly',
    label: 'ежемесячно',
  },
]

export const HabitModalBody = ({ tags, actionType, onDelete }: HabitModalBodyProps) => {

  return (
    <>
      <div className="flex gap-4 justify-center">
        <Form.Item
          name="up"
          valuePropName="checked"
          label={null}
          style={{ marginBottom: 0 }}
        >
          <Checkbox>Полезная</Checkbox>
        </Form.Item>
        <Form.Item
          name="down"
          valuePropName="checked"
          label={null}
          style={{ marginBottom: 0 }}
        >
          <Checkbox>Вредная</Checkbox>
        </Form.Item>
      </div>
      <div>
        <div className="text-base">
          Сбросить счётчик
        </div>
        <div className="mt-3">
          <Form.Item
            name="frequency"
          >
            <Select
              options={frequencies}
            />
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
