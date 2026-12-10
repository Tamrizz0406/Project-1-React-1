import { editTodo, getTodoById,deleteData } from "@/api/todo"
import { Button } from "@/components/ui/button"
import { getUsers } from "@/reducers/todo"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router"
import type { AppDispatch, RootState } from "./store"

const Info = () => {
  const { id } = useParams()
  const { info } = useSelector((store: RootState) => store.Todo)
  const { data: users } = useSelector((store: RootState) => store.todo)
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const [modalEdit, setModalEdit] = useState(false)
  const [editName, setEditName] = useState("")
  const [editDescription, setEditDescription] = useState("")
  const [editCompleted, setEditCompleted] = useState(false)
  const [editPriority, setEditPriority] = useState("medium")
  const [editDueDate, setEditDueDate] = useState("")
  const [editUserId, setEditUserId] = useState("")

  useEffect(() => {
    if (id) dispatch(getTodoById(id))
    dispatch(getUsers())
  }, [dispatch, id])

  function saveEdit() {
    dispatch(editTodo({
      id: Number(id),
      name: editName,
      description: editDescription,
      isCompleted: editCompleted,
      priority: editPriority,
      dueDate: editDueDate ? `${editDueDate}T00:00:00Z` : null,
      userId: Number(editUserId),
    }))
    setModalEdit(false)
  }

  return (
    <div className="p-6">
      <Button className="mb-4" onClick={() => navigate(-1)}>
        Back
      </Button>

      {info && (
        <div className="border rounded p-4 shadow-sm flex flex-col gap-2">
          <h1 className="text-2xl font-semibold">{info.name}</h1>
          <p>{info.description}</p>
          <p>Status: {info.isCompleted ? "Completed" : "Not completed"}</p>
          <p>Priority: {info.priority}</p>
          <p>Due date: {info.dueDate ? info.dueDate.slice(0, 10) : "No date"}</p>
          <p>Owner: {info.owner?.name}</p>

          <div className="flex gap-3 flex-wrap">
            {info.images?.map((el) => (
              <img key={el.id} src={el.url} alt={info.name} className="w-48 h-48 object-cover rounded" />
            ))}
          </div>

          <div className="flex gap-2">
  <Button
    onClick={() => {
      setEditName(info.name)
      setEditDescription(info.description)
      setEditCompleted(info.isCompleted)
      setEditPriority(info.priority)
      setEditDueDate(info.dueDate ? info.dueDate.slice(0, 10) : "")
      setEditUserId(String(info.userId))
      setModalEdit(true)
    }}
  >
    Edit
  </Button>
  <Button
    variant="destructive"
    onClick={async () => {
      await dispatch(deleteData(Number(id)))
      navigate(-1)
    }}
  >
    Delete
  </Button>
</div>
        </div>
      )}

      {modalEdit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded w-80 flex flex-col gap-3">
            <h2 className="text-lg font-semibold">Edit todo</h2>

            <input className="border p-2 rounded" value={editName}
              onChange={(e) => setEditName(e.target.value)} />
            <input className="border p-2 rounded" value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)} />
            <label className="flex gap-2 items-center">
              <input type="checkbox" checked={editCompleted}
                onChange={(e) => setEditCompleted(e.target.checked)} />
              Completed
            </label>
            <select className="border p-2 rounded" value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}>
              <option value="low">low</option>
              <option value="medium">medium</option>
              <option value="high">high</option>
            </select>
            <input type="date" className="border p-2 rounded" value={editDueDate}
              onChange={(e) => setEditDueDate(e.target.value)} />
            <select className="border p-2 rounded" value={editUserId}
              onChange={(e) => setEditUserId(e.target.value)}>
              {users.map((el) => (
                <option key={el.id} value={el.id}>{el.name}</option>
              ))}
            </select>

            <div className="flex gap-2 justify-end">
              <Button variant="secondary" onClick={() => setModalEdit(false)}>
                Cancel
              </Button>
              <Button onClick={saveEdit}>Save</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Info