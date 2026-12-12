import { Button } from "@/components/ui/button"
import { addAtom, deleteAtom, userAtom } from "@/store/atom"
import { useAtom } from "jotai"




const Jotai = () => {
    const [data, setData] = useAtom(userAtom)
    const [, setDelete] = useAtom(deleteAtom)
    const [name, setName] = useAtom(addAtom)
  return (
    <div>
    <div className="grid grid-cols-2 gap-4 max-w-[1200px] m-auto py-10">
      {
        data.map((el)=>{
            return <div key={el.id} className=" border-2">
                <h1>{el.status?"Active":"Inactive"}</h1>
                <h2>{el.description}</h2>
                <Button onClick={()=> setDelete(el.id)} variant="destructive">Delete</Button>
            </div>
        })
      }
    </div>
    </div>
  )
}

export default Jotai
