import { atom } from 'jotai';



export const userAtom = atom([{ id: 4, status: true, description: "Good Guy"},{ id: 3, status: true, description: "Good Guy"},{ id: 2, status: false, description: "Good Guy"},{ id: 1, status: false, description: "Good Guy"}])




export const deleteAtom = atom(null, (get,set,id)=>{
    set(userAtom, get(userAtom).filter((e)=> e.id!= id))
})



export const addAtom = atom(null, (get,set,user)=>{
    set(userAtom, [...get(userAtom),user])
})

