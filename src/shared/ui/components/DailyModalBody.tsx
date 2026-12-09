import { Button, Checkbox, DatePicker, Form, InputNumber, Radio, Select, type FormInstance } from "antd"
import type { Tag } from "../../model"
import dayjs from "dayjs"
import { useEffect, useState } from "react"
import type { CheckboxGroupProps } from "antd/es/checkbox"
import Text from "antd/es/typography/Text"
import { TagsSelect } from "./TagsSelect"
import { FormChecklist } from "./FormChecklist"

interface DailyModalBodyProps {
  tags: Tag[],
  actionType: string,
  onDelete: () => void,
  form: FormInstance,
  startDate: string | null,
  initialChecklist: Record<string, boolean>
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

const repeat = [
  {
    value: 'MONDAY',
    label: 'пн',
  },
  {
    value: 'TUESDAY',
    label: 'вт',
  },
  {
    value: 'WEDNESDAY',
    label: 'ср',
  },
  {
    value: 'THURSDAY',
    label: 'чт',
  },
  {
    value: 'FRIDAY',
    label: 'пт',
  },
  {
    value: 'SATURDAY',
    label: 'сб',
  },
  {
    value: 'SUNDAY',
    label: 'вс',
  },
]

const daysOfWeek: Record<number, string> = {
  0: 'Воскресенье',
  1: 'Понедельник',
  2: 'Вторник',
  3: 'Среду',
  4: 'Четверг',
  5: 'Пятницу',
  6: 'Субботу',
}

const options: CheckboxGroupProps<string>['options'] = [
  { label: 'Число месяца', value: 'dayOfMonth' },
  { label: 'День недели', value: 'weekOfMonth' },
];

const initialRepeat = repeat.map((item) => item.value);

export const DailyModalBody = ({ tags, actionType, onDelete, form, startDate, initialChecklist }: DailyModalBodyProps) => {

  const frequency: string | undefined = Form.useWatch('frequency', form)
  const repeatsOn: string | undefined = Form.useWatch('repeatsOn', form)
  const everyX: number | undefined = Form.useWatch('everyX', form)
  const [date, setDate] = useState<dayjs.Dayjs | null>(null)

  useEffect(() => {
    if (actionType === 'create') {
      form.setFieldsValue({
        everyX: 1,
        frequency: 'weekly',
        repeat: initialRepeat,
        repeatsOn: 'dayOfMonth',
        startDate: dayjs().format('YYYY-MM-DD')
      })

      setDate(dayjs())
    } else {
      setDate(dayjs(startDate))
    }
  }, [])

  return (
    <>
      <div>
        <div className="mb-6">
          <FormChecklist initialChecklist={initialChecklist} />
        </div>
        <div className="text-base">
          Дата начала
        </div>
        <div className="mt-3">
          <Form.Item
            name="startDate"
            getValueProps={(value) => ({
              value: value ? dayjs(value) : undefined,
            })}
            normalize={(value) => (value ? value.format('YYYY-MM-DD') : undefined)}
          >
            <DatePicker 
              style={{width: '100%'}} 
              onChange={(date) => setDate(date)} allowClear={false} 
            />
          </Form.Item>
        </div>
      </div>
      <div>
        <div className="text-base">
          Повторения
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
      <div>
        <div className="text-base">
          Повторять каждый
        </div>
        <div className="mt-3 flex gap-3">
          <Form.Item
            name="everyX"
            style={{ width: '100%' }}
            rules={[
              {required: true, message: 'Пожалуйста, введите число'},
              {
                validator: (_, value) => {
                  if (value === undefined || value === null) {
                    return Promise.resolve();
                  }
                  if (value > 0) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Значение должно быть больше 0'));
                },
              },
            ]}
          >
            <InputNumber
              min={1}
              style={{ width: '100%' }}
            />
          </Form.Item>
          <div className="h-8 px-2 flex items-center bg-gray-200">
            {frequency === 'daily' ? 'День' : frequency === 'weekly' ? 'Неделя' : 'Месяц'}
          </div>
        </div>
      </div>
      {frequency === 'weekly' &&
        <div>
          <div className="text-base">
            Повторять по
          </div>
          <div className="mt-3 flex gap-3">
            <Form.Item
              name="repeat"
              style={{ marginBottom: 8 }}
            >
              <Checkbox.Group options={repeat} />
            </Form.Item>
          </div>
        </div>}
      {frequency === 'monthly' &&
        <div className="mb-6">
          <div className="text-base">
            Повторять по
          </div>
          <div className="mt-3">
            <Form.Item
              name="repeatsOn"
              style={{marginBottom: 0}}
            >
              <Radio.Group 
                options={options} 
              />
            </Form.Item>
            {date && everyX &&
              <Text style={{marginTop: '10px', display: 'block'}}>
                {repeatsOn === 'dayOfMonth' ?
                  <>Повторять {everyX > 1 ? `каждые ${everyX} месяца` : 'каждый месяц'} {date.date()} числа</>
                  :
                  <>
                    Повторять {everyX > 1 ? `каждые ${everyX} месяца` : 'каждый месяц'} в {daysOfWeek[date.day()]} {Math.ceil(date.date() / 7)}-й недели месяца
                  </>
                }
              </Text>}
          </div>
        </div>}
      <div>
        <div className="text-base">
          Теги
        </div>
        <div className="mt-3">
          <TagsSelect tags={tags} />
        </div>
      </div>
      <div className="flex justify-center">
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
