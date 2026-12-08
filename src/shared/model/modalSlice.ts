import { createSlice, type PayloadAction, type UnknownAction } from "@reduxjs/toolkit"
import type { Task, TaskTypes } from "./types"
import { taskApi } from "../api/redux/task";


interface ModalState {
  isOpen: boolean,
  modalData: ModalData,
}

export interface ModalData {
  type: string,
  taskType: TaskTypes,
  data: null | Task,
}

const initialState: ModalState = {
  isOpen: false,
  modalData: {
    type: '',
    taskType: 'todo',
    data: null,
  }
}

const endpointsToTrack = [
  taskApi.endpoints.createTask.matchFulfilled,
  taskApi.endpoints.updateTask.matchFulfilled,
  taskApi.endpoints.deleteTask.matchFulfilled,
];

const isDataFulfilled = (action: UnknownAction) => 
  endpointsToTrack.some((matcher) => matcher(action));

export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<ModalData>) => {
      state.isOpen = true
      state.modalData = action.payload
    },
    closeModal: (state) => {
      state.isOpen = false
    }
  },
  extraReducers: builder => {
    builder
      .addMatcher(isDataFulfilled, (state) => {
        state.isOpen = false
      })
  }
})

export const { openModal, closeModal } = modalSlice.actions

export const modalReducer = modalSlice.reducer