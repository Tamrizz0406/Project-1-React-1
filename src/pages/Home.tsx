import { addUserAtom, dataAtom, deleteUserAtom, editUserAtom, getUsersAtom } from '@/atom/atom'
import { Button } from '@/components/ui/button'
import { useAtomValue, useSetAtom } from 'jotai'
import { useEffect, useState } from 'react'

const Home = () => {
  const data = useAtomValue(dataAtom)
  const getUsers = useSetAtom(getUsersAtom)
  const addUser = useSetAtom(addUserAtom)
  const editUser = useSetAtom(editUserAtom)
  const deleteUser = useSetAtom(deleteUserAtom)

  const [modalAdd, setModalAdd] = useState(false)
  const [addName, setAddName] = useState('')
  const [addAge, setAddAge] = useState('')

  const [modalEdit, setModalEdit] = useState(false)
  const [editName, setEditName] = useState('')
  const [editAge, setEditAge] = useState('')
  const [editStatus, setEditStatus] = useState(true)
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className="p-6">
      <Button className="mb-4" onClick={() => setModalAdd(true)}>Add User</Button>

      {data.map((el) => (
        <div key={el.id} className="border rounded p-4 mb-2">
          <h1 className="mb-2">{el.name}, {el.age}</h1>
          <div className="flex gap-2">
            <Button
              onClick={() => {
                setIdx(el.id)
                setEditName(el.name)
                setEditAge(String(el.age))
                setEditStatus(el.status)
                setModalEdit(true)
              }}
            >
              Edit
            </Button>
            <Button variant="destructive" onClick={() => deleteUser(el.id)}>Delete</Button>
          </div>
        </div>
      ))}

      {modalAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded w-80 flex flex-col gap-3">
            <input className="border p-2 rounded" placeholder="Name" value={addName}
              onChange={(e) => setAddName(e.target.value)} />
            <input className="border p-2 rounded" type="number" placeholder="Age" value={addAge}
              onChange={(e) => setAddAge(e.target.value)} />
            <Button variant="secondary" onClick={() => setModalAdd(false)}>Cancel</Button>
            <Button
              onClick={() => {
                addUser({ name: addName, age: Number(addAge), status: true })
                setAddName('')
                setAddAge('')
                setModalAdd(false)
              }}
            >
              Save
            </Button>
          </div>
        </div>
      )}

      {modalEdit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded w-80 flex flex-col gap-3">
            <input className="border p-2 rounded" value={editName}
              onChange={(e) => setEditName(e.target.value)} />
            <input className="border p-2 rounded" type="number" value={editAge}
              onChange={(e) => setEditAge(e.target.value)} />
            <Button variant="secondary" onClick={() => setModalEdit(false)}>Cancel</Button>
            <Button
              onClick={() => {
                editUser({ id: idx, name: editName, age: Number(editAge), status: editStatus })
                setModalEdit(false)
              }}
            >
              Save
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home