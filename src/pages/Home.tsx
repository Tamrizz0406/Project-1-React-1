import { Button } from "@/components/ui/button"
import { useAddUserMutation, useDeleteUserMutation, useEditUserMutation, useGetUsersQuery } from "./users"
import { useState } from "react"


import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const Home = () => {
  const { data, isLoading, isError } = useGetUsersQuery(null)
  const [deleteUser] = useDeleteUserMutation()

  const [addData] = useAddUserMutation()
  const [modalAdd, setModalAdd] = useState(false)
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [status, setStat] = useState(false)


  const [editData] = useEditUserMutation()
const [modalEdit, setModalEdit] = useState(false)
const [editName, setEditName] = useState("")
const [editAge, setEditAge] = useState("")
const [editStatus, setEditStatus] = useState(false)
const [idx, setIdx] = useState(0)

  if (isLoading) return <p className="p-4">Загрузка...</p>
  if (isError) return <p className="p-4 text-red-500">Ошибка</p>

  return (
    <div className="p-4">
        <Button onClick={()=> setModalAdd(true)}>Add New User</Button>
      {data?.data.map((el) => (
        <div key={el.id} className="flex justify-between border-b py-2">
          <h1>{el.name}</h1>
          <div>
           <button
    className="rounded bg-blue-600 px-3 py-1 text-white"
    onClick={() => {
      setIdx(el.id)
      setEditName(el.name)
      setEditAge(String(el.age))
      setEditStatus(el.status)
      setModalEdit(true)
    }}
  >
    Edit
  </button>
          <button
            className="rounded bg-red-500 px-3 py-1 text-white"
            onClick={() => deleteUser(el.id)}
          >
            Delete
          </button>

          </div>
        </div>
      ))}

      {
        modalAdd && (
            <Dialog open={modalAdd}onOpenChange={setModalAdd}>
        <DialogContent className="sm:max-w-sm">
      <form onSubmit={async(e)=>{
        e.preventDefault()
        await addData({name, age:Number(age), status})
        setName("")
        setAge("")
        setStat(false)
        setModalAdd(false)
      }}>
          <DialogHeader>
            <DialogTitle>Add profile</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input  name="name" value={name} onChange={(e)=> setName(e.target.value)}  />
            </Field>
            <Field>
              <Label htmlFor="username-1">Age</Label>
              <Input name="username" value={age} onChange={(e)=> setAge(e.target.value)}/>
            </Field>
            <Label htmlFor="status" className="flex items-center gap-2">
            <input
              id="status"
              type="checkbox"
              checked={status}
              onChange={(e) => setStat(e.target.checked)}
            />
            Status
          </Label>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Save changes</Button>
          </DialogFooter>
      </form>
        </DialogContent>
    </Dialog>
        )
      }


      <Dialog open={modalEdit} onOpenChange={setModalEdit}>
  <DialogContent className="sm:max-w-sm">
    <form
      onSubmit={async (e) => {
        e.preventDefault()
        await editData({ id: idx, name: editName, age: Number(editAge), status: editStatus })
        setModalEdit(false)
      }}
    >
      <DialogHeader>
        <DialogTitle>Edit profile</DialogTitle>
      </DialogHeader>
      <FieldGroup>
        <Field>
          <Label htmlFor="edit-name">Name</Label>
          <Input id="edit-name" value={editName} onChange={(e) => setEditName(e.target.value)} />
        </Field>
        <Field>
          <Label htmlFor="edit-age">Age</Label>
          <Input id="edit-age" type="number" value={editAge} onChange={(e) => setEditAge(e.target.value)} />
        </Field>
        <Field>
          <Label htmlFor="edit-status" className="flex items-center gap-2">
            <input
              id="edit-status"
              type="checkbox"
              checked={editStatus}
              onChange={(e) => setEditStatus(e.target.checked)}
            />
            Status
          </Label>
        </Field>
      </FieldGroup>
      <DialogFooter>
        <DialogClose render={<Button variant="outline">Cancel</Button>} />
        <Button type="submit">Save changes</Button>
      </DialogFooter>
    </form>
  </DialogContent>
</Dialog>
    </div>
  )
}

export default Home