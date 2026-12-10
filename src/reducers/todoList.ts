import { getTodo, getTodoById } from "@/api/todo"
import { createSlice } from "@reduxjs/toolkit"

interface Task {
  id: number
  name: string
  description: string
  isCompleted: boolean
  priority: string
  dueDate: string | null
  owner: { id: number; name: string }
  images: { id: number; url: string }[]
  userId: number
}

const todoSlice = createSlice({
  name: "Todo",
  initialState: { data: [] as Task[], info: null as Task | null },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getTodo.fulfilled, (state, action) => {
      state.data = action.payload || []
    })
    builder.addCase(getTodoById.fulfilled, (state, action) => {
      state.info = action.payload
    })
  },
})

export default todoSlice.reducer