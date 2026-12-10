import { getTodo, deleteData, addData } from "@/api/todo"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { AppDispatch, RootState } from "./store"
import { getUsers } from "@/reducers/todo"
import { useNavigate } from "react-router"

const About = () => {
  const { data } = useSelector((store: RootState) => store.Todo)
  const { data: users } = useSelector((store: RootState) => store.todo)
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const [modalAdd, setModalAdd] = useState(false)
  const [addName, setAddName] = useState("")
  const [addDescription, setAddDescription] = useState("")
  const [addUserId, setAddUserId] = useState("")
  const [addImage, setAddImage] = useState<File>()

  useEffect(() => {
    dispatch(getTodo())
    dispatch(getUsers())
  }, [dispatch])

  function saveAdd() {
    const formData = new FormData()
    if (addImage) formData.append("images", addImage)
    formData.append("name", addName)
    formData.append("description", addDescription)
    formData.append("userId", addUserId)

    dispatch(addData(formData))

    setAddName("")
    setAddDescription("")
    setAddImage(undefined)
    setModalAdd(false)
  }

  return (
    <div className="p-6">
      <div className="flex gap-2 mb-4">
        <select
          className="border p-2 rounded"
          value={addUserId}
          onChange={(e) => setAddUserId(e.target.value)}
        >
          <option value="">Choose user</option>
          {users.map((el) => (
            <option key={el.id} value={el.id}>
              {el.name}
            </option>
          ))}
        </select>

        <Button disabled={!addUserId} onClick={() => setModalAdd(true)}>
          Add New Todo
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {data.map((el) => (
          <div key={el.id} className="border rounded p-4 shadow-sm">
            <h1 className="mb-3">{el.name}</h1>
            <Button variant="destructive" onClick={() => dispatch(deleteData(el.id))}>
              Delete
            </Button>
            <Button onClick={() => navigate(`/info/${el.id}`)}>Info</Button>
          </div>
        ))}
      </div>

      {modalAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white text-black p-6 rounded w-80 flex flex-col gap-3">
            <h2 className="text-lg font-semibold">
              Add todo: {users.find((el) => el.id === Number(addUserId))?.name}
            </h2>

            <input
              type="file"
              className="border p-2 rounded"
              onChange={(e) => setAddImage(e.target.files?.[0])}
            />
            <input
              className="border p-2 rounded"
              placeholder="Name"
              value={addName}
              onChange={(e) => setAddName(e.target.value)}
            />
            <input
              className="border p-2 rounded"
              placeholder="Description"
              value={addDescription}
              onChange={(e) => setAddDescription(e.target.value)}
            />

            <div className="flex gap-2 justify-end">
              <Button variant="secondary" onClick={() => setModalAdd(false)}>
                Cancel
              </Button>
              <Button onClick={saveAdd}>Save</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default About