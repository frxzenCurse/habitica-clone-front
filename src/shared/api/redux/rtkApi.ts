import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "../service/axiosBaseQuery";

export const rtkApi = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery(),
  tagTypes: ['Auth', 'Task', 'Tag', 'Statistics'],
  endpoints: () => ({})
})
