import { Button } from "@/components/ui/button"
import axios from "axios"
import { useEffect, useState } from "react"
import {useForm} from "react-hook-form"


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


const Users = () => {
    const api = "https://test-swagger-2ph6.onrender.com/users"

    const [users, setUsers] = useState<any[]>([])

    const [modalAdd, setModalAdd] = useState(false)
    const [modalEdit, setModalEdit] = useState(false)
    const [editId, setEditId] = useState("")



      const addForm = useForm()
      const editForm = useForm()




    async function editUser(value: any) {
    try {
        await axios.put(api + "/" + editId, {
            name: value.name,
            email: value.email,
            password: value.password,
            role: value.role,
            city: value.city,
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        })

        getUsers()
        setModalEdit(false)
        editForm.reset()

    } catch (error) {
        console.error(error)
    }
}

     const openEdit = (el: any) => {
    setEditId(el.id)

    editForm.reset({
        name: el.name,
        email: el.email,
        role: el.role,
        city: el.city,
        password: ""
    })

    setModalEdit(true)
}



   async function addUser(value: any) {
    try {
         await axios.post(api, value, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        })
        getUsers()
        setModalAdd(false)
        addForm.reset()

    } catch (error) {
        console.error(error)
    }
}



    async function deleteUser(id:number) {
        try {
            await axios.delete(api+`/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            })
            getUsers()
        } catch (error) {
            console.error(error);
            
        }
    }


    async function getUsers() {
        try {
            const {data} = await axios.get(api, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            })
            setUsers(data)
        } catch (error) {
            console.error(error);
            
        }
    }




    useEffect(()=>{
        getUsers()
    },[])

  return (
    <div>
        <Button variant="secondary" className="bg-blue-400 text-white" onClick={() => { addForm.reset(); setModalAdd(true) }}>Add new User</Button>
      <table border={1} className="w-[800px] mx-auto text-center border-2 border-gray-400 border-collapse">
        <thead>
            <tr className="bg-gray-200">
                <th className="text-start p-4">name</th>
                <th className="text-start">email</th>
                <th className="text-start">role</th>
                <th className="text-start">city</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            {
                users.map((e)=>{
                    return (
                        <tr key={e.id}>
                            <td className="text-start p-4">{e.name}</td>
                            <td className="text-start">{e.email}</td>
                            <td className="text-start">{e.role}</td>
                            <td className="text-start">{e.city}</td>
                            <td>
                                <Button onClick={()=> deleteUser(e.id)} variant="destructive" >
                                    Delete
                                </Button>
                                <Button onClick={()=> openEdit(e)} variant="outline">Edit</Button>
                            </td>
                        </tr>
                    )
                })
            }
        </tbody>
      </table>

      <Dialog open={modalAdd} onOpenChange={setModalAdd}>
        <DialogContent className="sm:max-w-sm">
     <form onSubmit={addForm.handleSubmit(addUser)}>
          <DialogHeader>
            <DialogTitle>Add profile</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" {...addForm.register("name",{required:true})} />
            </Field>
            <Field>
              <Label htmlFor="name-1">Email</Label>
              <Input id="name-1" {...addForm.register("email",{required:true})} />
            </Field>
            <Field>
              <Label htmlFor="name-1">Password</Label>
              <Input id="name-1" {...addForm.register("password",{required:true})} />
            </Field>
            <select
                {...addForm.register("role")}
                className="border p-3 rounded-xl"
            >
                <option value="user">User</option>
                <option value="admin">Admin</option>
            </select>
            <Field>
              <Label htmlFor="name-1">City</Label>
              <Input id="name-1" {...addForm.register("city",{required:true})} />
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
     <form onSubmit={editForm.handleSubmit(editUser)}>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">Name</Label>
              <Input id="name-1" {...editForm.register("name",{required:true})} />
            </Field>
            <Field>
              <Label htmlFor="name-1">Email</Label>
              <Input id="name-1" {...editForm.register("email",{required:true})} />
            </Field>
            <select
                {...editForm.register("role")}
                className="border p-3 rounded-xl"
            >
                <option value="user">User</option>
                <option value="admin">Admin</option>
            </select>
            <Field>
              <Label htmlFor="name-1">City</Label>
              <Input id="name-1" {...editForm.register("city",{required:true})} />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button type="submit">Save</Button>
          </DialogFooter>
      </form>
        </DialogContent>
    </Dialog>
    </div>
  )
}

export default Users
