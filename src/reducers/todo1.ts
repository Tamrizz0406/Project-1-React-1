import { createSlice } from '@reduxjs/toolkit'


export const counterSlice = createSlice({
  name: 'todo',
  initialState: {
    data: [
        {id:1, name:"Muhammad", status:true},
        {id:2, name:"Abubakr", status:false},
        {id:3, name:"Ali", status:true}
    ],
  },
  reducers: {
    addTodo: (state,action)=>{
        state.data.push(action.payload)
    },

    deleteTodo: (state, action)=>{
        state.data = state.data.filter((el)=>
            el.id != action.payload
        )
    },

     editTodo: (state, action) => {
      state.data = state.data.map((e) =>
        e.id === action.payload.id ? { ...e, ...action.payload } : e
      )
    },
    
    checkTodo: (state,action)=>{
        state.data = state.data.map((el)=>
            el.id === action.payload? {...el, status: !el.status} :el
        )
    },

    },
  },
})

export const { addTodo,deleteTodo,editTodo,checkTodo } = counterSlice.actions
export default counterSlice.reducer