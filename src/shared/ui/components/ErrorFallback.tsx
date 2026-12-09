import { Button, Result } from 'antd'

interface ErrorFallbackProps {
  message: string,
  handleReset: () => void,
}

export const ErrorFallback = ({ message, handleReset }: ErrorFallbackProps) => {
  return (
    <Result
      status="error"
      title="Произошла ошибка"
      subTitle={message}
      extra={[
        <Button type="primary" key="console" onClick={handleReset}>
          Попробовать снова
        </Button>,
      ]}
    >
    </Result>
  )
}
