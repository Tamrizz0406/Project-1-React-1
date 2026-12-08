import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from './store'
import { addTodo, deleteTodo, editTodo, checkTodo } from '@/reducers/todo'

const Home = () => {
  const { data } = useSelector((store: RootState) => store.todo)
  const dispatch = useDispatch()

  const [modalAdd, setModalAdd] = useState(false)
  const [addName, setAddName] = useState('')

  const [modalEdit, setModalEdit] = useState(false)
  const [editName, setEditName] = useState('')
  const [idx, setIdx] = useState(0)

  return (
    <div className="p-6 max-w-md mx-auto">
      <button
        className="bg-green-600 text-white px-4 py-2 rounded"
        onClick={() => setModalAdd(true)}
      >
        Add
      </button>

      {data.map((e) => (
        <div key={e.id} className="flex items-center gap-3 border-b py-3">
          <input
            type="checkbox"
            checked={e.status}
            onChange={() => dispatch(checkTodo(e.id))}
          />
          <p className={`flex-1 ${e.status ? 'line-through' : ''}`}>{e.name}</p>
          <button
            className="text-blue-600"
            onClick={() => {
              setIdx(e.id)
              setEditName(e.name)
              setModalEdit(true)
            }}
          >
            Edit
          </button>
          <button
            className="text-red-600"
            onClick={() => dispatch(deleteTodo(e.id))}
          >
            Delete
          </button>
        </div>
      ))}

      {modalAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white text-black p-5 rounded flex flex-col gap-3">
            <h2>Add todo</h2>
            <input
              className="border p-2 rounded"
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
            />
            <button
              className="bg-blue-600 text-white p-2 rounded"
              onClick={() => {
                dispatch(addTodo({ id: Date.now(), name: addName, status: false }))
                setAddName('')
                setModalAdd(false)
              }}
            >
              Save
            </button>
            <button onClick={() => setModalAdd(false)}>Cancel</button>
          </div>
        </div>
      )}

      {modalEdit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white text-black p-5 rounded flex flex-col gap-3">
            <h2>Edit todo</h2>
            <input
              className="border p-2 rounded"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
            />
            <button
              className="bg-blue-600 text-white p-2 rounded"
              onClick={() => {
                dispatch(editTodo({ id: idx, name: editName }))
                setModalEdit(false)
              }}
            >
              Save
            </button>
            <button onClick={() => setModalEdit(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home