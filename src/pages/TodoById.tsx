import axios from "axios"
import { useEffect, useState } from "react"




const Users = () => {
    const productById = `https://test-swagger-2ph6.onrender.com/products/${id}`

    const [data, setData] = useState<any>(null) 


    async function getProdById() {
        try {
            const {data} = await axios.get(productById,{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`,   
                }
            })
            setData(data)
        } catch (error) {
            console.error(error)
        }
    }





    useEffect(()=>{
        getProdById()
    },[id])

  return (
    <div>
      {
        data.map((el:any)=>{
            return(
                <div key={el.id} className="w-[400px] flex flex-col items-center">
                    <img className="w-[400px]" src={el.image} alt="" />
                    <h1>{el.name}</h1>
                    <p>{el.price}</p>
                    <p>99 `${el.unit}`</p>
                    <p>{el.discount?"Huge Discount":"NO Discount"}</p>
                </div>
            )
        })
      }
    </div>
  )
}

export default Users
