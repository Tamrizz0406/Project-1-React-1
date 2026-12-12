import  axios  from 'axios';
import { create } from "zustand";

const api = "https://to-dos-api.softclub.tj/api/todos"


interface Todo {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  priority: String;
  images: { id: number; url: string }[];
}

interface TodoStore {
  data: Todo[];
  getTodos: () => Promise<void>;
}


export const useTodoStore = create<TodoStore>()((set) => ({
  data: [],

  getTodos: async () => {
    try {
      const { data } = await axios.get(api);
      set({ data: data.data });
    } catch (error) {
      console.error(error);
    }
  },
}));