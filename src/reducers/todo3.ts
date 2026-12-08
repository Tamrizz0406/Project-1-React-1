import { createSlice } from '@reduxjs/toolkit'


export const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    data:[
        {id:1, name:"Abdulmajid", status: true},
        {id:2, name:"Nasrullo", status: false},
        {id:3, name:"Shahrom", status: true},
    ]
  },
  reducers: {
    addTodo: (state, action)=>{
        state.data.push(action.payload)
    },
    deleteTodo: (state, action)=>{
        state.data = state.data.filter((el)=> el.id != action.payload)
    },

    editTodo:(state,action)=>{
        state.data = state.data.map((e)=>
            e.id === action.payload.id?{...e, ...action.payload}:e
        )
    },
    checkTodo: (state, action)=>{
        state.data = state.data.map((e)=>
            e.id === action.payload? {...e, status: !e.status}:e
        )
    }
  }
})

export const { addTodo,deleteTodo,editTodo,checkTodo } = counterSlice.actions

export default counterSlice.reducer