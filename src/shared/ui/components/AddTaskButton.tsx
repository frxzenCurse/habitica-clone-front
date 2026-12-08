import { Button, Dropdown, type MenuProps } from 'antd';
import { CarryOutOutlined, CheckCircleOutlined, IssuesCloseOutlined, PlusOutlined } from '@ant-design/icons';
import { useAppDispatch } from '../../lib';
import { openModal, type TaskTypes } from '../../model';

const AddTaskButton = () => {

  const dispatch = useAppDispatch()

  const items = [
    {
      key: 'habit',
      label: 'привычку',
      icon: <IssuesCloseOutlined />,
    },
    {
      key: 'daily',
      label: 'ежедневное дело',
      icon: <CarryOutOutlined />,
    },
    {
      key: 'todo',
      label: 'задачу',
      icon: <CheckCircleOutlined />,
    },
  ];

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    const modalData = {
      type: 'create',
      taskType: key as TaskTypes,
      data: null,
    }

    dispatch(openModal(modalData))
  };

  return (
    <Dropdown
      menu={{
        items,
        onClick: handleMenuClick,
        style: { width: 215, padding: '6px 0' },
      }}
      trigger={['click']}
      placement="bottomRight"
    >
      <Button
        type="primary"
        icon={<PlusOutlined />}
      >
        Добавить задачу
      </Button>
    </Dropdown>
  );
};

export default AddTaskButton;
