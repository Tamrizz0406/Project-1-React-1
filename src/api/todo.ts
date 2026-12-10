import { createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

const api = "https://to-dos-api.softclub.tj/api/todos"

export const getTodo = createAsyncThunk("Todo/getTodo", async () => {
  try {
    const { data } = await axios.get(api)
    return data.data
  } catch (error) {
    console.error(error)
  }
})

export const deleteData = createAsyncThunk("Todo/deleteData", async (id: number, { dispatch }) => {
    try {
        await axios.delete(`${api}/${id}`)
        dispatch(getTodo())
    } catch (error) {
        console.error(error)
    }
})

export const addData = createAsyncThunk("Todo/addData", async (formData: FormData, { dispatch }) => {
    try {
        await axios.post(api, formData)
        dispatch(getTodo())
    } catch (error) {
        console.error(error)
    }
})




export const getTodoById = createAsyncThunk("Todo/getTodoById", async (id:string) => {
  try {
    const { data } = await axios.get(api+"/"+id)
    return data.data
  } catch (error) {
    console.error(error)
  }
})


interface EditTask {
  id: number
  name: string
  description: string
  isCompleted: boolean
  priority: string
  dueDate: string | null
  userId: number
}

export const editTodo = createAsyncThunk("Todo/editTodo", async (task: EditTask, { dispatch }) => {
  try {
    await axios.put(`https://to-dos-api.softclub.tj/api/todos/${task.id}`, task)
    dispatch(getTodoById(String(task.id)))
  } catch (error) {
    console.error(error)
  }
})