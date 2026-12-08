import type { Tag, User, Task } from "../../model";
import { ENPOINTS } from "../service/endpoints";
import { rtkApi } from "./rtkApi";

export const userApi = rtkApi.injectEndpoints({
  endpoints: builder => ({
    getUser: builder.query<User, void>({
      query: () => ({
        url: ENPOINTS.GET_USER,
      }),
      providesTags: ['Auth']
    }),
    // getUserTasks: builder.query<Task[], void>({
    //   query: () => ({
    //     url: ENPOINTS.GET_USER_TASKS
    //   }),
    //   providesTags: ['Task']
    // }),
    // getUserTags: builder.query<Tag[], void>({
    //   query: () => ({
    //     url: ENPOINTS.GET_USER_TAGS,
    //   }),
    //   providesTags: ['Tag']
    // })
  })
})

export const { useGetUserQuery } = userApi;
