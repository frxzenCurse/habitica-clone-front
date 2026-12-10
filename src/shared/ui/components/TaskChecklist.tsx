import { Checkbox, Collapse, type CollapseProps } from "antd";

interface TaskChecklistProps {
  checklist: Record<string, boolean>,
  collapseChecklist: boolean,
  onCollapse: (collapsed: boolean) => void,
  onChange: (checklist: Record<string, boolean>) => void,
}

export const TaskChecklist = ({ checklist, collapseChecklist, onCollapse, onChange }: TaskChecklistProps) => {

  const checklistEntries = Object.entries(checklist)

  const content = (
    <div>
      {checklistEntries.map(([item, checked]) =>
        <div
          key={item}
          className="group relative"
        >
          <Checkbox
            checked={checked}
            onChange={e => onChange({...checklist, [item]: e.target.checked})}
          >
            {item}
          </Checkbox>
        </div>
      )}
    </div>
  )

  const checkedItems = checklistEntries.reduce((acc, [_, checked]) => {
    if (checked) {
      acc++
    }
    return acc;
  }, 0)

  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: `${checkedItems}/${checklistEntries.length}`,
      children: content,
      styles: {
        header: {
          padding: '4px'
        },
      }
    },
  ];

  const handleChange = (key: string | string[]) => {
    if (key.length) {
      onCollapse(false)
    } else {
      onCollapse(true)
    }
  };

  if (!checklistEntries.length) return null;

  return (
    <div className="mt-2.5">
      <Collapse
        defaultActiveKey={collapseChecklist ? [] : ['1']}
        onChange={handleChange} 
        bordered={false}
        items={items}
      />
    </div>
  )
}
