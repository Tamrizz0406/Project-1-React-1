import { useTodoStore } from "@/store/asyncStore"
import { useEffect } from "react"

const ZustandAsync = () => {
    const data = useTodoStore((state)=> state.data)
    const getTodos = useTodoStore((state)=> state.getTodos)




    useEffect(()=>{
        getTodos()
    },[getTodos])

  return (
    <div>
      {
        data.map((el)=>{
            return <div>

                {el.images.map((img)=>{
                    return <img className="w-[100px]" key={img.id} src={img.url} alt="" />
                })}
                <h1>{el.name}</h1>
                <h1>{el.description}</h1>
                <h1>{el.isCompleted?"Active":"Inactive"}</h1>
                <h1>{el.priority}</h1>
            </div>
        })
      }
    </div>
  )
}

export default ZustandAsync
