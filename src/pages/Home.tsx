import { useEffect, useState } from "react"
import { useData } from "./store"
import { Button } from "@/components/ui/button"

const Home = () => {
    const { dataList, getData, deleteUser, addUser, editUser,searchUser } = useData()

    const [modalAdd, setModalAdd] = useState(false)
    const [addImage, setAddImage] = useState("")
    const [addTitle, setAddTitle] = useState("")
    const [addDate, setAddDate] = useState("")
    const [addDescription, setAddDescription] = useState("")

    const [modalEdit, setModalEdit] = useState(false)
    const [editId, setEditId] = useState(0)
    const [editImage, setEditImage] = useState("")
    const [editTitle, setEditTitle] = useState("")
    const [editDate, setEditDate] = useState("")
    const [editDescription, setEditDescription] = useState("")


    const [search, setSearch] = useState("")

    useEffect(() => {
        getData()
    }, [])

    async function addData() {
        await addUser({
            image: addImage,
            title: addTitle,
            date: addDate,
            description: addDescription,
        })
        setAddImage("")
        setAddTitle("")
        setAddDate("")
        setAddDescription("")
        setModalAdd(false)
    }

    async function editData() {
        await editUser(editId, {
            image: editImage,
            title: editTitle,
            date: editDate,
            description: editDescription,
        })
        setModalEdit(false)
    }

    return (
        <div className="p-5">
            <Button className="mb-5" onClick={() => setModalAdd(true)}>Add</Button>
            <input className="rounded border p-2" placeholder="Search"
                value={search}
                onChange={(e) => {
                 setSearch(e.target.value)
                 searchUser(e.target.value)
                }}
                />
            <div className="grid grid-cols-3 gap-10">
                {dataList.map((el: any) => {
                    return <div className="border-2 p-5" key={el.id}>
                        <img className="w-[200px]" src={el.image} alt="" />
                        <h3 className="text-xl">{el.title}</h3>
                        <h3 className="text-xl">{el.date}</h3>
                        <h1 className="text-xl">{el.description}</h1>
                        <div className="mt-3 flex gap-2">
                            <Button variant="destructive" onClick={() => deleteUser(el.id)}>Delete</Button>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    setEditId(el.id)
                                    setEditImage(el.image)
                                    setEditTitle(el.title)
                                    setEditDate(el.date)
                                    setEditDescription(el.description)
                                    setModalEdit(true)
                                }}
                            >
                                Edit
                            </Button>
                        </div>
                    </div>
                })}
            </div>

            {modalAdd && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50">
                    <div className="flex w-96 flex-col gap-3 rounded bg-white p-5">
                        <h2 className="text-lg font-bold">Add</h2>
                        <input className="rounded border p-2" placeholder="Image URL" value={addImage} onChange={(e) => setAddImage(e.target.value)} />
                        <input className="rounded border p-2" placeholder="Title" value={addTitle} onChange={(e) => setAddTitle(e.target.value)} />
                        <input className="rounded border p-2" placeholder="Date" value={addDate} onChange={(e) => setAddDate(e.target.value)} />
                        <input className="rounded border p-2" placeholder="Description" value={addDescription} onChange={(e) => setAddDescription(e.target.value)} />
                        <Button onClick={addData}>Save</Button>
                        <Button variant="outline" onClick={() => setModalAdd(false)}>Cancel</Button>
                    </div>
                </div>
            )}

            {modalEdit && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/50">
                    <div className="flex w-96 flex-col gap-3 rounded bg-white p-5">
                        <h2 className="text-lg font-bold">Edit</h2>
                        <input className="rounded border p-2" placeholder="Image URL" value={editImage} onChange={(e) => setEditImage(e.target.value)} />
                        <input className="rounded border p-2" placeholder="Title" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                        <input className="rounded border p-2" placeholder="Date" value={editDate} onChange={(e) => setEditDate(e.target.value)} />
                        <input className="rounded border p-2" placeholder="Description" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
                        <Button onClick={editData}>Save</Button>
                        <Button variant="outline" onClick={() => setModalEdit(false)}>Cancel</Button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Home