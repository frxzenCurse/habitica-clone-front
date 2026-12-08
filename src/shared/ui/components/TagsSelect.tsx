import { Form, Select } from "antd"
import type { Tag } from "../../model"
import { useState } from "react"
import { useCreateTagMutation } from "../../api"
import { RequestContainer } from "./RequestContainer"

interface TagsSelectProps {
  tags: Tag[],
}

export const TagsSelect = ({ tags }: TagsSelectProps) => {

  const [search, setSearch] = useState('')
  const [createTag, { isLoading, error }] = useCreateTagMutation()

  async function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && search) {
      try {
        await createTag({name: search}).unwrap()
        setSearch('')
      } catch(e) {
        console.log(e)
      }
    }
  }

  return (
    <RequestContainer isLoading={isLoading} error={error}>
      <Form.Item
        name="tags"
        normalize={(values: string[]) =>
          Array.isArray(values)
            ? values.map((v) => (typeof v === 'string' ? JSON.parse(v) : v))
            : values
        }
        getValueProps={(values: Tag[]) => ({
          value: Array.isArray(values)
            ? values.map((v) => (typeof v === 'object' ? JSON.stringify(v) : v))
            : values,
        })}
      >
        <Select
          mode="multiple"
          allowClear
          options={tags.map(item => ({
            value: JSON.stringify(item),
            label: item.name,
          }))}
          onKeyDown={onKeyDown}
          showSearch={{
            onSearch: (value) => setSearch(value),
            searchValue: search
          }}
          notFoundContent={
            <div style={{ padding: '12px', textAlign: 'center', color: '#888' }}>
              Нажмите Enter, чтобы добавить тег: '{search}'
            </div>
          }
        />
      </Form.Item>
    </RequestContainer>
  )
}
