
import { create } from "zustand";

interface User {
  id: number;
  name: string;
  age: number;
}

interface UserStore {
  data: User[];
  deleteUser: (id: number) => void;
  addUser: (user: User) => void;
  editUser: (user: User)=>void
}

export const useUserStore = create<UserStore>()((set) => ({
  data: [
    { id: 1, name: "Ali", age: 20 },
    { id: 2, name: "Vali", age: 25 },
    { id: 3, name: "Hasan", age: 25 },
  ],

  deleteUser: (id) => {
    set((state) => ({
      data: state.data.filter((el) => el.id !== id),
    }));
  },

  addUser: (user)=>{
    set((state)=>({
        data: [...state.data, user]
    }))
  },

  editUser: (user)=>{
    set((state)=>({
        data: state.data.map((el)=> el.id===user.id? user : el)
    }))
  }
 

}));

