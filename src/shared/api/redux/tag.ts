import type { Tag, TagDto } from "../../model";
import { ENPOINTS } from "../service/endpoints";
import { rtkApi } from "./rtkApi";


export const tagApi = rtkApi.injectEndpoints({
  endpoints: builder => ({
    getUserTags: builder.query<Tag[], void>({
      query: () => ({
        url: ENPOINTS.GET_USER_TAGS,
      }),
      providesTags: ['Tag']
    }),
    createTag: builder.mutation<void, TagDto>({
      query: (taskForm) => ({
        url: ENPOINTS.TAG_ROUTE,
        method: 'POST',
        data: taskForm,
      }),
      invalidatesTags: ['Tag']
    }),
    updateTag: builder.mutation<void, TagDto>({
      query: (taskForm) => ({
        url: ENPOINTS.TAG_ROUTE + taskForm.id,
        method: 'PUT',
        data: taskForm,
      }),
      invalidatesTags: ['Tag']
    }),
    updateTagList: builder.mutation<void, TagDto[]>({
      query: (tagList) => ({
        url: ENPOINTS.UPDATE_TAG_LIST,
        method: 'PUT',
        data: tagList,
      }),
      invalidatesTags: ['Tag']
    }),
    deleteTag: builder.mutation<void, number>({
      query: (id) => ({
        url: ENPOINTS.TAG_ROUTE + id,
        method: 'DELETE',
      }),
      invalidatesTags: ['Tag']
    })
  })
})

export const { 
  useCreateTagMutation, 
  useDeleteTagMutation, 
  useUpdateTagMutation,
  useUpdateTagListMutation,
  useGetUserTagsQuery,
} = tagApi;
