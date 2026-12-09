import { DeleteTwoTone, PlusSquareTwoTone } from "@ant-design/icons"
import { Checkbox, Collapse, Form, Input, type CollapseProps } from "antd"
import { useState } from "react"

interface FormChecklistProps {
  initialChecklist: Record<string, boolean>
}

export const FormChecklist = ({ initialChecklist }: FormChecklistProps) => {

  const [value, setValue] = useState('')
  const [checklist, setChecklist] = useState<Record<string, boolean>>(initialChecklist)

  const content = (
    <div>
      <div className="mb-2 relative">
        <div className='absolute left-1 top-0 z-2'>
          <PlusSquareTwoTone />
        </div>
        <Input
          value={value}
          style={{ padding: '0 24px' }} 
          placeholder="Новый пункт списка"
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          size="small"
        />
        
      </div>
        {Object.entries(checklist).map(([item, checked]) =>
          <div
            key={item}
            className="group relative"
          >
            <Form.Item
              name={['checklist', item]}
              style={{ marginBottom: '8px' }}
              valuePropName="checked"
              initialValue={checked}
            >
              <Checkbox
                checked={checked}
                onChange={e => setChecklist({...checklist, [item]: e.target.checked})}
              >
                {item}
              </Checkbox>
            </Form.Item>
            <div
              className='absolute right-1 top-1 z-2 cursor-pointer transition opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto'
              onClick={() => {
                const obj = {...checklist}
                delete obj[item]
                setChecklist(obj)
              }}
            >
              <DeleteTwoTone />
            </div>
          </div>
        )}
    </div>
  )

  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: 'Список',
      children: content,
      styles: {
        header: {
          borderBottom: '1px solid gray'
        },
        body: {
          paddingTop: '8px'
        }
      }
    },
  ];

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (value && !Object.hasOwn(checklist, value)) {
        setChecklist({...checklist, [value]: false})
        setValue('')
      }
    }
  }

  return (
    <Collapse
      expandIconPlacement={'end'}
      bordered={false}
      items={items}
    />
  )
}
