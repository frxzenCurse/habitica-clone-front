import { Input, Space } from 'antd'
import { TagsFilter } from './TagsFilter'
import AddTaskButton from './AddTaskButton'

interface NavigationProps {
  selectedTags: string[],
  onSelectChange: (values: string[]) => void,
  search: string,
  onChange: (search: string) => void,
}

export const Navigation = ({ selectedTags, onSelectChange, search, onChange }: NavigationProps) => {

  return (
    <>
      <div className='flex'>
        <Space style={{width: '100%', display: 'flex', justifyContent: 'center'}}>
          <Input 
            style={{width: '300px'}}
            value={search}
            onChange={e => onChange(e.target.value)}
          />
          <TagsFilter 
            selectedTags={selectedTags}
            onSelectChange={onSelectChange}
          />
        </Space>
        <div className='ml-auto'>
          <AddTaskButton />
        </div>
      </div>
    </>
  )
}
