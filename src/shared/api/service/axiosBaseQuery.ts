import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import type { AxiosRequestConfig, AxiosError } from 'axios';
import { $api } from './request';
import type { ApiError } from '../types';


export const axiosBaseQuery = (): BaseQueryFn<
  {
    url: string;
    method?: AxiosRequestConfig['method'];
    data?: AxiosRequestConfig['data'];
    params?: AxiosRequestConfig['params'];
    headers?: AxiosRequestConfig['headers'];
  },
  unknown,
  ApiError
> =>
  async ({ url, method = 'GET', data, params, headers }) => {
    try {
      const result = await $api({
        url,
        method,
        data,
        params,
        headers,
      });
      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError as AxiosError<ApiError>;

      return {
        error: {
          status: err.response?.data.status,
          timestamp: err.response?.data.timestamp,
          message: err.response?.data.message || err.message
        }
      }
    }
  };
