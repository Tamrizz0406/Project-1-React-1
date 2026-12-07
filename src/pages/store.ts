import axios from "axios";
import {create} from "zustand"


const api = "https://69b55733be587338e715a58f.mockapi.io/Card1";


 export const useData = create((set,get: any) => ({
    dataList : [],  

    getData: async () => {
        try {
            const {data} = await axios.get(api)
            set({dataList: data})
        } catch (error) {
            console.error(error);
            
        }
    },


    deleteUser: async (id:number) => {
        try {
            await axios.delete(`${api}/${id}`)
            set((state:any)=>({
                dataList:state.dataList.filter((el)=> el.id!=id)
            }))
        } catch (error) {
            console.error(error);
            
        }
    },


   addUser: async (newUser: any) => {
    try {
        const { data } = await axios.post(api, newUser)
        set((state: any) => ({
            dataList: [...state.dataList, data]
        }))
    } catch (error) {
        console.error(error);
    }
},

editUser: async (id: number, updatedUser: any) => {
    try {
        const { data } = await axios.put(`${api}/${id}`, updatedUser)
        set((state: any) => ({
            dataList: state.dataList.map((el: any) => el.id == id ? data : el)
        }))
    } catch (error) {
        console.error(error)
        get().getData()  
    }
},



searchUser: async (value: string) => {
    try {
        const { data } = await axios.get(api)
        set({
            dataList: data.filter((el: any) =>
                el.title.toLowerCase().includes(value.toLowerCase())
            )
        })
    } catch (error) {
        console.error(error)
    }
},



    localList: [
    { id: 1, name: "Ali", description: "Frontend developer", age: 20 },
    { id: 2, name: "Sara", description: "UI designer", age: 22 },
    { id: 3, name: "Rustam", description: "Backend developer", age: 25 },
    { id: 4, name: "Madina", description: "Project manager", age: 28 },
],

    

    addLocal: (newItem) => {
        set((state) => ({
            localList: [...state.localList, { id: Date.now(), ...newItem }]
        }))
    },

    deleteLocal: (id: number) => {
        set((state) => ({
            localList: state.localList.filter((el) => el.id !== id)
        }))
    },

    editLocal: (id: number, updatedItem) => {
        set((state) => ({
            localList: state.localList.map((el) =>
                el.id === id ? { ...el, ...updatedItem } : el
            )
        }))
    },



}))