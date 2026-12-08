import { Popover } from "antd";
import type { Tag } from "../../model";
import { TagOutlined } from "@ant-design/icons";

interface TagsProps {
  tags: Tag[],
}

export const Tags = ({ tags }: TagsProps) => {

  const content = (
    <div className="flex flex-wrap gap-1.5" style={{ maxWidth: '250px' }}>
      {tags.map(item =>
        <div key={item.id} className="text-white p-1.5 border-2 border-white rounded-lg">{item.name}</div>
      )}
    </div>
  );

  return (
    <div className="text-lg cursor-pointer">
      {tags.length ?
        <Popover
          content={content}
          placement="bottomRight"
          arrow={false}
          styles={{
            container: { backgroundColor: 'black', }
          }}
        >
          <TagOutlined />
        </Popover>
        :
        null
      }
    </div>
  )
}
