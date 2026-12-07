import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useData } from "./store"

const About = () => {
  const { localList, deleteLocal, addLocal, editLocal } = useData()

  const [modalAdd, setModalAdd] = useState(false)
  const [addName, setAddName] = useState("")
  const [addDescription, setAddDescription] = useState("")
  const [addAge, setAddAge] = useState("")


  const [modalEdit, setModalEdit] = useState(false)
  const [editId, setEditId] = useState(0)
  const [editName, setEditName] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [editAge, setEditAge] = useState("")

  function addData() {
    addLocal({
      name: addName,
      description: addDescription,
      age: Number(addAge),
    })
    setAddName("")
    setAddDescription("")
    setAddAge("")
    setModalAdd(false)
  }

  function editData() {
    editLocal(editId, {
      name: editName,
      description: editDescription,
      age: Number(editAge),
    })
    setModalEdit(false)
  }

  return (
    <div className="p-5">
      <Button className="mb-5" onClick={() => setModalAdd(true)}>Add</Button>

      <div className="grid grid-cols-3 gap-5">
        {localList.map((el: any) => (
          <div className="border-2 p-5" key={el.id}>
            <h3 className="text-xl">{el.name}</h3>
            <p>{el.description}</p>
            <p>Age: {el.age}</p>
            <div className="mt-3 flex gap-2">
              <Button variant="destructive" onClick={() => deleteLocal(el.id)}>Delete</Button>
              <Button
                variant="outline"
                onClick={() => {
                  setEditId(el.id)
                  setEditName(el.name)
                  setEditDescription(el.description)
                  setEditAge(String(el.age))
                  setModalEdit(true)
                }}
              >
                Edit
              </Button>
            </div>
          </div>
        ))}
      </div>

      {modalAdd && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="flex w-96 flex-col gap-3 rounded bg-white p-5">
            <h2 className="text-lg font-bold">Add</h2>
            <input className="rounded border p-2" placeholder="Name" value={addName} onChange={(e) => setAddName(e.target.value)} />
            <input className="rounded border p-2" placeholder="Description" value={addDescription} onChange={(e) => setAddDescription(e.target.value)} />
            <input className="rounded border p-2" placeholder="Age" type="number" value={addAge} onChange={(e) => setAddAge(e.target.value)} />
            <Button onClick={addData}>Save</Button>
            <Button variant="outline" onClick={() => setModalAdd(false)}>Cancel</Button>
          </div>
        </div>
      )}

      {modalEdit && (
        <div className="fixed inset-0 flex items-center justify-center bg-black">
          <div className="flex w-96 flex-col gap-3 rounded bg-white p-5">
            <h2 className="text-lg font-bold">Edit</h2>
            <input className="rounded border p-2" placeholder="Name" value={editName} onChange={(e) => setEditName(e.target.value)} />
            <input className="rounded border p-2" placeholder="Description" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
            <input className="rounded border p-2" placeholder="Age" type="number" value={editAge} onChange={(e) => setEditAge(e.target.value)} />
            <Button onClick={editData}>Save</Button>
            <Button variant="outline" onClick={() => setModalEdit(false)}>Cancel</Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default About