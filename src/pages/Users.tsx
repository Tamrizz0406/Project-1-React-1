import { Button } from "@/components/ui/button";
import axios from "axios";
import { use, useEffect, useState } from "react";
import { useForm } from "react-hook-form"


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

    const [data, setData] = useState<any>([]) 
    
    const [modalAdd, setModalAdd] = useState(false) 
    const [modalEdit, setModalEdit] = useState(false) 
    const [editId, setEditId] = useState("") 
    const addForm = useForm()
    const editForm = useForm()




    async function addUser(value:any) {
        try {
            await axios.post(api, value,{
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                }
            })
            getUsers() 
            setModalAdd(false) 
        } catch (error) {
            console.error(error);
            
        }
    }
    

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



    const openEdit =(el:any)=>{
        setEditId(el.id)
        editForm.setValue("name",el.name)
        editForm.setValue("email",el.email)
        editForm.setValue("role",el.role)
        editForm.setValue("city",el.city)
        setModalEdit(true)
    } 



    async function getUsers() {
    try {
      const {data} = await axios.get(api, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        }
      })
      setData(data)
    } catch (error) {
      console.error(error);
    }
  }



  async function deleteUser(id:number) {
    try {
        await axios.delete(`${api}/${id}`,{
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            }
        })
        getUsers()
    } catch (error) {
        console.error(error);
        
    }
  }




  useEffect(()=>{
    getUsers()
  },[])



  return (
    <div>
        <div>
            <Button onClick={()=>setModalAdd(true)}>Add profile</Button>
        </div>
     
        <div>
                <table className="border-2 mx-auto mt-10 p-3">
                    <thead>
                        <tr className="border-1 p-4">
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>City</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.map((el:any)=>{
                                return(
                                    <tr key={el.id}>
                                        <td>{el.name}</td>
                                        <td>{el.email}</td>
                                        <td>{el.role}</td>
                                        <td>{el.city}</td>
                                        <td>
                                            <Button variant="destructive" onClick={()=> deleteUser(el.id)}>Delete</Button>
                                            <Button onClick={()=> openEdit(el)}>Edit</Button>
                                        </td>

                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        
      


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
            <DialogTitle>edit profile</DialogTitle>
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
            <Button type="submit">Save changes</Button>
          </DialogFooter>
      </form>
        </DialogContent>
    </Dialog>



    </div>
  )
}

export default Users
