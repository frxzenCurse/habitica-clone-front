import { Modal } from "antd"
import { useAppDispatch, useAppSelector } from "../../lib";
import { closeModal } from "../../model";
import { TaskModalContainer } from "./TaskModalContainer";


export const TaskModal = () => {
  const { isOpen, modalData } = useAppSelector(state => state.modal)
  const dispatch = useAppDispatch()
  
  const handleCancel = () => {
    dispatch(closeModal())
  };

  return (
    <Modal
      open={isOpen}
      onCancel={handleCancel}
      closable={false}
      footer={null}
      destroyOnHidden={true}
      styles={{
        container: {padding: 0, background: 'transparent'},
      }}
    >
      <TaskModalContainer 
        type={modalData.type}
        taskType={modalData.taskType}
        data={modalData.data}
      />
    </Modal>
  )
}
