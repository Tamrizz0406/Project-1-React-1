import { createSlice } from '@reduxjs/toolkit'

const todoSlice = createSlice({
  name: 'todo',
  initialState: {
    data: [
      { id: 1, name: 'Learn React', status: true },
      { id: 2, name: 'Learn Redux', status: false },
    ],
  },
  reducers: {
    addTodo: (state, action) => {
      state.data.push(action.payload)
    },
    deleteTodo: (state, action) => {
      state.data = state.data.filter((e) => e.id !== action.payload)
    },
    editTodo: (state, action) => {
      state.data = state.data.map((e) =>
        e.id === action.payload.id ? { ...e, ...action.payload } : e
      )
    },
    checkTodo: (state, action) => {
      state.data = state.data.map((e) =>
        e.id === action.payload ? { ...e, status: !e.status } : e
      )
    },
  },
})

export const { addTodo, deleteTodo, editTodo, checkTodo } = todoSlice.actions
export default todoSlice.reducer