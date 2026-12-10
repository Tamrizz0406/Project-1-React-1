import usersReducer from '@/reducers/todo'
import todoReducer from '@/reducers/todoList' 
import { configureStore } from '@reduxjs/toolkit'

export const store = configureStore({
  reducer: {
    todo: usersReducer,   // пользователи, /api/users
    Todo: todoReducer,    // задачи, /api/todos
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store