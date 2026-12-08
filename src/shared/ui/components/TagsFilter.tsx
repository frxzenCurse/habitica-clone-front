import { useEffect, useState } from 'react';
import { Popover, Button, Checkbox, Divider, Typography, Form, type FormProps, Input, Empty } from 'antd';
import { DeleteOutlined, FilterOutlined, PlusSquareTwoTone } from '@ant-design/icons';
import type { TagDto } from '../../model';
import { useDeleteTagMutation, useGetUserTagsQuery } from '../../api';
import { RequestContainer } from './RequestContainer';
import { useUpdateTagListMutation } from '../../api/redux/tag';

const { Text, Link } = Typography;

interface TagsFilterProps {
  selectedTags: string[],
  onSelectChange: (values: string[]) => void,
}

export const TagsFilter = ({selectedTags, onSelectChange}: TagsFilterProps) => {
  const {data: tags, isLoading: isGetLoading, error: getError} = useGetUserTagsQuery()
  const [deleteTag, { isLoading: isDeleteLoading, error: deleteError }] = useDeleteTagMutation()
  const [updateTags, { isLoading: isUpdateLoading, error: errorUpdate }] = useUpdateTagListMutation()
  const [isOpen, setIsOpen] = useState(false);
  const [isRedacting, setIsRedacting] = useState(false)
  const [value, setValue] = useState('')
  const [form] = Form.useForm();

  let isLoading = isGetLoading || isDeleteLoading || isUpdateLoading
  let error = getError || deleteError || errorUpdate

  const onFinish: FormProps['onFinish'] = async (values: Record<number, string>) => {
    const entities: TagDto[] = []
    for (const [key, value] of Object.entries(values)) {
      entities.push({id: Number(key), name: value})
    }

    if (value) {
      entities.push({ name: value })
    }

    try {
      await updateTags(entities).unwrap()
      setIsRedacting(false)
      setValue('')
    } catch(e) {
      console.log(e)
    }
  };

  function onKeyDown(key: string) {
    if (key === 'Enter' && value) {
      form.submit()
    }
  }

  useEffect(() => {
    if (isRedacting && tags) {
      const initialValue = tags.reduce((acc, item) => {
        acc[item.id] = item.name

        return acc;
      }, {} as Record<number, string>)

      form.setFieldsValue(initialValue)
    }
  }, [isRedacting, tags])

  const content = (
    <div style={{ width: 460, padding: '8px 4px 0' }}>
      {tags ?
        <>
          <div style={{ marginBottom: 20 }}>
            <Text strong style={{ display: 'block', fontSize: 15, marginBottom: 4 }}>
              Теги
            </Text>
            {!isRedacting &&
              <Link
                onClick={() => setIsRedacting(true)}
                style={{ fontSize: 13 }}
              >
                Изменить теги
              </Link>}
          </div>
          <>
            {isRedacting ?
              <Form
                name="tags"
                form={form}
                onFinish={onFinish}
                autoComplete="off"
                style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}
              >
                {tags.map(item =>
                  <div className='relative group' key={item.id}>
                    <Form.Item
                      name={`${item.id}`}
                      rules={[{ required: true, message: 'Пожалуйста заполните поле' }]}
                      style={{ marginBottom: 0 }}
                    >
                      <Input name={`${item.id}`} style={{ paddingRight: '24px' }} />
                    </Form.Item>
                    <div 
                      className='absolute right-1.5 top-1.5 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity'
                      onClick={() => deleteTag(item.id)} 
                    >
                      <DeleteOutlined />
                    </div>
                  </div>
                )}
                <div className='relative'>
                  <Input 
                    name='newTag' 
                    placeholder='Новый тег' 
                    style={{ paddingLeft: '24px' }} 
                    value={value}
                    onChange={e => setValue(e.target.value)}
                    onKeyDown={e => onKeyDown(e.key)}
                  />
                  <div className='absolute left-1.5 top-1.5'>
                    <PlusSquareTwoTone />
                  </div>
                </div>
              </Form>
              :
              <Checkbox.Group
                value={selectedTags}
                onChange={onSelectChange}
                style={{ width: '100%' }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr 1fr',
                    gap: '16px 24px',
                    width: '100%',
                  }}
                >
                  {tags.map((tag) => (
                    <Checkbox key={tag.id} value={tag.name} style={{ marginInlineStart: 0 }}>
                      {tag.name}
                    </Checkbox>
                  ))}
                </div>
              </Checkbox.Group>
            }
          </>
          <Divider style={{ margin: '24px 0 12px' }} />
          <>
            {isRedacting ?
              <div className='flex justify-center items-center gap-3'>
                <Link
                  onClick={() => form.submit()}
                  style={{ fontSize: 13 }}
                >
                  Сохранить изменения
                </Link>
                <Button
                  type="text"
                  onClick={() => setIsRedacting(false)}
                  style={{ color: '#8c8c8c', padding: 0 }}
                >
                  Назад
                </Button>
              </div>
              :
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Button
                  type="text"
                  danger
                  onClick={() => onSelectChange([])}
                  style={{ padding: 0 }}
                >
                  Очистить все фильтры
                </Button>
                <Button
                  type="text"
                  onClick={() => setIsOpen(false)}
                  style={{ color: '#8c8c8c', padding: 0 }}
                >
                  Отмена
                </Button>
              </div>
            }
          </>
        </>
        :
        <Empty />
      }
    </div>
  );

  return (
    <RequestContainer isLoading={isLoading} error={error}>
      <Popover
        content={content}
        trigger="click"
        placement="bottomLeft"
        arrow={false}
        open={isOpen}
        onOpenChange={setIsOpen}
      >
        <Button icon={<FilterOutlined />}>
          Теги
        </Button>
      </Popover>
    </RequestContainer>
  );
}
