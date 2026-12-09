import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const api = 'https://to-dos-api.softclub.tj/api/users'

interface User {
  id: number
  name: string
}

interface NewUser {
  name: string
  age: number
  status: boolean
}

export const getUsers = createAsyncThunk('todo/getUsers', async () => {
  try {
    const {data} = await axios.get(api)
    return data.data
  } catch (error) {
    console.error(error)
  }
})

export const deleteData = createAsyncThunk('todo/deleteData', async (id,{dispatch}) => {
  try {
    await axios.delete(api+"/"+id)
    dispatch(getUsers())
  } catch (error) {
    console.error(error)
  }
})

export const editData = createAsyncThunk('todo/editData',async (user: User, { dispatch }) => {
  try {
    await axios.put(`${api}/${user.id}`,user)
    dispatch(getUsers())
  } catch (error) {
    console.error(error)
  }
})


export const addData = createAsyncThunk('todo/addData', async (user: NewUser, { dispatch }) => {
  try {
    await axios.post(api, user)
    dispatch(getUsers())
  } catch (error) {
    console.error(error)
  }
})









const todoSlice = createSlice({
  name: 'todo',
  initialState: { data: [] as User[] },   
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getUsers.fulfilled, (state, action) => {
      state.data = action.payload      
    })
  },
})

export default todoSlice.reducer