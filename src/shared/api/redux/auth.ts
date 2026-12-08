import { setToLocalStorage } from "../../helpers";
import type { LoginFormType, RegistrationFormType } from "../../model";
import { ENPOINTS } from "../service/endpoints";
import type { TokenResponse } from "../types";
import { rtkApi } from "./rtkApi";

// TODO: разобраться с transformResponse (transformResponse срабатывает и когда ошибка и когда нет?)
export const authApi = rtkApi.injectEndpoints({
  endpoints: builder => ({
    login: builder.mutation<TokenResponse, LoginFormType>({
      query: loginForm => ({
        url: ENPOINTS.LOGIN,
        method: 'POST',
        data: loginForm,
      }),
      transformResponse: (response: TokenResponse) => {
        setToLocalStorage('access_token', `Bearer ${response.accessToken}`)
        return response;
      },
      invalidatesTags: (result, error) => {
        if (error) {
          return []
        }
        return ['Auth']
      },
    }),
    register: builder.mutation<TokenResponse, RegistrationFormType>({
      query: registerForm => ({
        url: ENPOINTS.REGISTER,
        method: 'POST',
        data: registerForm,
      }),
      transformResponse: (response: TokenResponse) => {
        setToLocalStorage('access_token', `Bearer ${response.accessToken}`)
        // try {
        // } catch (e) {
        //   console.log('ошибка при записи access token', e)
        // }
        return response;
      },
      invalidatesTags: (result, error) => {
        if (error) {
          return []
        }

        return ['Auth']
      },
    }),
  })
})

export const { useLoginMutation, useRegisterMutation } = authApi;