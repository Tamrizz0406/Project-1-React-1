import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { AppDispatch, RootState } from './store'
import { deleteData, getUsers,editData,addData } from '@/reducers/todo'






const Home = () => {
  const { data } = useSelector((store: RootState) => store.todo)
  const dispatch = useDispatch<AppDispatch>()


const [modalEdit, setModalEdit] = useState(false)
const [editName, setEditName] = useState('')
const [idx, setIdx] = useState(0)

const [modalAdd, setModalAdd] = useState(false)
const [addName, setAddName] = useState('')
const [addAge, setAddAge] = useState('')




  useEffect(() => {
    dispatch(getUsers())
  }, [])


  function saveEdit() {
  const user = data.find((el) => el.id === idx)
  dispatch(editData({ ...user, id: idx, name: editName }))
  setModalEdit(false)
}


function saveAdd() {
  dispatch(addData({ name: addName, age: Number(addAge), status: true }))
  setAddName('')
  setAddAge('')
  setModalAdd(false)
}

  return (
  <div className="max-w-5xl mx-auto p-6">
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-semibold">Users</h1>
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        onClick={() => setModalAdd(true)}
      >
        Add
      </button>
    </div>

    <div className="grid grid-cols-3 gap-4">
      {data.map((el) => {
        return (
          <div key={el.id} className="border rounded p-4 shadow-sm">
            <h2 className="font-medium mb-3">{el.name}</h2>
            <div className="flex gap-2">
              <button
                className="bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1 rounded"
                onClick={() => {
                  setIdx(el.id)
                  setEditName(el.name)
                  setModalEdit(true)
                }}
              >
                Edit
              </button>
              <button
                className="bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1 rounded"
                onClick={() => dispatch(deleteData(el.id))}
              >
                Delete
              </button>
            </div>
          </div>
        )
      })}
    </div>

    {modalEdit && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
        <div className="bg-white text-black p-6 rounded w-80 flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Edit user</h2>
          <input
            className="border p-2 rounded"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
          />
          <div className="flex gap-2 justify-end">
            <button
              className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
              onClick={() => setModalEdit(false)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white"
              onClick={saveEdit}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    )}

    {modalAdd && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
        <div className="bg-white text-black p-6 rounded w-80 flex flex-col gap-3">
          <h2 className="text-lg font-semibold">Add user</h2>
          <input
            className="border p-2 rounded"
            placeholder="Name"
            value={addName}
            onChange={(e) => setAddName(e.target.value)}
          />
          <input
            className="border p-2 rounded"
            type="number"
            placeholder="Age"
            value={addAge}
            onChange={(e) => setAddAge(e.target.value)}
          />
          <div className="flex gap-2 justify-end">
            <button
              className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
              onClick={() => setModalAdd(false)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white"
              onClick={saveAdd}
            >
              Save
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
)
}

export default Home