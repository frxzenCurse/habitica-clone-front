import type { SerializedError } from "@reduxjs/toolkit"
import { Spin } from "antd"
import Text from "antd/es/typography/Text"
import type { AxiosError } from "axios"
import { getErrorMessage } from "../../helpers"
import type { ReactNode } from "react"

interface RequestContainerProps {
  isLoading?: boolean,
  error: AxiosError | SerializedError | undefined,
  children: ReactNode,
}

export const RequestContainer = ({ isLoading, error, children }: RequestContainerProps) => {
  return (
    <div className="relative">
      {isLoading &&
        <div className='loader'>
          <Spin size="large" />
        </div>}
      <div className={`container ${isLoading ? 'loading' : ''}`}>
        {children}
      </div>
      {error && 
        <Text type='danger'>{getErrorMessage(error)}</Text>}
    </div>
  )
}
