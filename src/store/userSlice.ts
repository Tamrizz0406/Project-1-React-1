import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
  name: "users",
  initialState: {
    data: [
        { id: 1, name: "Ali", age: 20 },
        { id: 2, name: "Voldemort", age: 435 },
        { id: 3, name: "Dumbldore", age: 74 }
    ],
  },
  reducers: {
    deleteUser: (state, action) => {
      state.data = state.data.filter((el) => el.id !== action.payload);
    },
    addUser: (state, action) => {
      state.data.push(action.payload);
    },
    editUser: (state, action) => {
      state.data = state.data.map((el) =>
        el.id === action.payload.id ? action.payload : el
      );
    },
  },
});

export const { deleteUser, addUser, editUser } = userSlice.actions;