import { atom } from "jotai"
import axios from "axios"

const api = "https://to-dos-api.softclub.tj/api/users"

export interface User {
  id: number
  name: string
  age: number
  status: boolean
}

export const dataAtom = atom<User[]>([])

export const getUsersAtom = atom(null, async (_get, set) => {
  try {
    const { data } = await axios.get(api)
    set(dataAtom, data.data)
  } catch (error) {
    console.error(error)
  }
})


export const addUserAtom = atom(null, async (_get, set, user: Omit<User, "id">) => {
  try {
    await axios.post(api, user)
    set(getUsersAtom)
  } catch (error) {
    console.error(error)
  }
})


export const editUserAtom = atom(null, async (_get, set, user: User) => {
  try {
    await axios.put(`${api}/${user.id}`, user)
    set(getUsersAtom)
  } catch (error) {
    console.error(error)
  }
})

export const deleteUserAtom = atom(null, async (_get, set, id: number) => {
  try {
    await axios.delete(`${api}/${id}`)
    set(getUsersAtom)
  } catch (error) {
    console.error(error)
  }
})