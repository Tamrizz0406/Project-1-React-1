import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { useAddTodosMutation, useDeleteTodosMutation, useEditTodosMutation, useGetTodoFullInfiniteQuery } from "./todos"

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
  const { data, isLoading, isFetching, hasNextPage, fetchNextPage } =
    useGetTodoFullInfiniteQuery(null)
  const [deleteFn] = useDeleteTodosMutation()

const [modalAdd, setModalAdd] = useState(false)
const [name, setName] = useState("")
const [description, setDescription] = useState("")
const [priority, setPriority] = useState("medium")
const [dueDate, setDueDate] = useState("")
const [userId, setUserId] = useState("")
const [images, setImages] = useState<File[]>([])
const [addData] = useAddTodosMutation()


const [editData] = useEditTodosMutation()
const [modalEdit, setModalEdit] = useState(false)
const [idx, setIdx] = useState(0)
const [editName, setEditName] = useState("")
const [editDescription, setEditDescription] = useState("")
const [editPriority, setEditPriority] = useState("medium")
const [editDueDate, setEditDueDate] = useState("")
const [editIsCompleted, setEditIsCompleted] = useState(false)
const [editImages, setEditImages] = useState<File[]>([])

  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage && !isFetching) {
        fetchNextPage()
      }
    })

    if (bottomRef.current) observer.observe(bottomRef.current)

    return () => observer.disconnect()
  }, [hasNextPage, isFetching, fetchNextPage])

  if (isLoading) return <p className="p-4">Загрузка...</p>

  return (
    <div className="p-4">
      <Button onClick={()=> setModalAdd(true)}>Add new User</Button>
      {data?.pages.map((page) =>
        page.data.map((el) => (
          <div key={el.id} className="flex items-center gap-3 border-b py-2">
  {el.images[0] && <img src={el.images[0].url} className="h-10 w-10 rounded" />}
  <div className="flex-1">
    <h1>{el.name}</h1>
    <p className="text-sm text-gray-500">{el.owner.name}</p>
  </div>
  <Button
  variant="outline"
  onClick={() => {
    setIdx(el.id)
    setEditName(el.name)
    setEditDescription(el.description)
    setEditPriority(el.priority)
    setEditDueDate(el.dueDate ?? "")
    setEditIsCompleted(el.isCompleted)
    setEditImages([])
    setModalEdit(true)
  }}
>
  Edit
</Button>
<Button variant="destructive" onClick={() => deleteFn(el.id)}>Delete</Button>


   <Dialog open={modalAdd} onOpenChange={setModalAdd}>
  <DialogContent className="sm:max-w-sm">
    <form
      onSubmit={async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append("name", name)
        formData.append("description", description)
        formData.append("priority", priority)
        if (dueDate) formData.append("dueDate", dueDate)
        formData.append("userId", userId)
        images.forEach((file) => formData.append("images", file))

        await addData(formData)

        setName("")
        setDescription("")
        setPriority("medium")
        setDueDate("")
        setUserId("")
        setImages([])
        setModalAdd(false)
      }}
    >
      <DialogHeader>
        <DialogTitle>Add todo</DialogTitle>
      </DialogHeader>
      <FieldGroup>
        <Field>
          <Label htmlFor="name">Name</Label>
          <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field>
          <Label htmlFor="description">Description</Label>
          <Input id="description" required value={description} onChange={(e) => setDescription(e.target.value)} />
        </Field>
        <Field>
          <Label htmlFor="priority">Priority</Label>
          <select
            id="priority"
            className="rounded border px-2 py-1"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="low">low</option>
            <option value="medium">medium</option>
            <option value="high">high</option>
          </select>
        </Field>
        <Field>
          <Label htmlFor="dueDate">Due date</Label>
          <Input id="dueDate" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </Field>
        <Field>
          <Label htmlFor="userId">User ID</Label>
          <Input id="userId" type="number" required value={userId} onChange={(e) => setUserId(e.target.value)} />
        </Field>
        <Field>
          <Label htmlFor="images">Images</Label>
          <input
            id="images"
            type="file"
            multiple
            required
            accept="image/*"
            onChange={(e) => setImages(Array.from(e.target.files ?? []))}
          />
        </Field>
      </FieldGroup>
      <DialogFooter>
        <DialogClose render={<Button variant="outline">Cancel</Button>} />
        <Button type="submit">Submit</Button>
      </DialogFooter>
    </form>
  </DialogContent>
</Dialog>


<Dialog open={modalEdit} onOpenChange={setModalEdit}>
  <DialogContent className="sm:max-w-sm">
    <form
      onSubmit={async (e) => {
        e.preventDefault()
        const formData = new FormData()
        formData.append("name", editName)
        formData.append("description", editDescription)
        formData.append("priority", editPriority)
        if (editDueDate) formData.append("dueDate", editDueDate)
        formData.append("isCompleted", String(editIsCompleted))
        editImages.forEach((file) => formData.append("images", file))

        await editData({ id: idx, formData })
        setModalEdit(false)
      }}
    >
      <DialogHeader>
        <DialogTitle>Edit todo</DialogTitle>
      </DialogHeader>
      <FieldGroup>
        <Field>
          <Label htmlFor="edit-name">Name</Label>
          <Input id="edit-name" required value={editName} onChange={(e) => setEditName(e.target.value)} />
        </Field>
        <Field>
          <Label htmlFor="edit-description">Description</Label>
          <Input id="edit-description" required value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
        </Field>
        <Field>
          <Label htmlFor="edit-priority">Priority</Label>
          <select
            id="edit-priority"
            className="rounded border px-2 py-1"
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
          >
            <option value="low">low</option>
            <option value="medium">medium</option>
            <option value="high">high</option>
          </select>
        </Field>
        <Field>
          <Label htmlFor="edit-dueDate">Due date</Label>
          <Input id="edit-dueDate" type="date" value={editDueDate} onChange={(e) => setEditDueDate(e.target.value)} />
        </Field>
        <Field>
          <Label htmlFor="edit-isCompleted" className="flex items-center gap-2">
            <input
              id="edit-isCompleted"
              type="checkbox"
              checked={editIsCompleted}
              onChange={(e) => setEditIsCompleted(e.target.checked)}
            />
            Completed
          </Label>
        </Field>
        <Field>
          <Label htmlFor="edit-images">New images</Label>
          <input
            id="edit-images"
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setEditImages(Array.from(e.target.files ?? []))}
          />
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
        ))
      )}

      <div ref={bottomRef} className="h-10" />

      {isFetching && <p className="py-2 text-center">Загрузка...</p>}
      {!hasNextPage && <p className="py-2 text-center text-gray-500">Больше нет данных</p>}
    </div>




  )
}

export default Home