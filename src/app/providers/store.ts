import { configureStore } from "@reduxjs/toolkit";
import { rtkApi } from "../../shared/api";
import { modalReducer } from "../../shared/model";

export const store = configureStore({
  reducer: {
    modal: modalReducer,
    [rtkApi.reducerPath]: rtkApi.reducer
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware()
      .concat(rtkApi.middleware)
})

declare global {
  type RootState = ReturnType<typeof store.getState>
  type AppDispatch = typeof store.dispatch
  type AppStore = typeof store
}
