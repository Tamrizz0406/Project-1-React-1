import axios from "axios";
import { useEffect, useState } from "react";

const Home = () => {
    const api = "https://test-swagger-2ph6.onrender.com/catalogs"

    const [data, setData] = useState([])


    async function getCatalog() {
        try {
        const {data}= await axios.get(api,{
            headers:{
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            }
        })
        setData(data)
        } catch (error) {
            console.error(error);
        }
    }




    useEffect(()=>{
        getCatalog()
    },[])


  return (
    <div className="grid grid-cols-3">
        {
            data.map((el)=>{
                return(
                    <div key={el.id} className="w-[400px] items-center border-2 p-4 m-4 rounded-xl shadow-xl">
                        <h1>{el.name}</h1>
                        <p>{el.slug}</p>
                    </div>
                )
            })
        }
    </div>
  )
}

export default Home
