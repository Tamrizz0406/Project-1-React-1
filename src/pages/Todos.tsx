import { useEffect, useState } from "react"
import axios from "axios"
import { Button } from "@/components/ui/button"
import { Link } from "react-router"


const Todos = () => {
  const catalogApi = "https://test-swagger-2ph6.onrender.com/catalogs"
  const productApi = "https://test-swagger-2ph6.onrender.com/products"


  const [data, setData] = useState<any[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPage] = useState(1)
  const [catalog,setCatalog] = useState([])
  const [catalogId, setCatalogId] = useState("")
  const [search,setSearch ] = useState("")



 async function getProducts() {
  try {
    const { data } = await axios.get(productApi, {
      params: {page,limit: 2,search,catalogId},
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    console.log(data)
    setData(data.data)
    setTotalPage(data.totalPages)
  } catch (error) {
    console.error(error)
  }
}


 async function getCatalogs() {
        try {
            const {data} = await axios.get(catalogApi)
            setCatalog(data)
        } catch (error) {
            console.error(error);
            
        }
      }



  useEffect(()=>{
    getProducts()
  },[page,search,catalogId])


  useEffect(()=>{
    getCatalogs()
  },[])

  return (
    <div>
      <input
  type="text"
  value={search}
  onChange={(e) => { setSearch(e.target.value); setPage(1) }}
  placeholder="Search..."
/>
    <select onChange={(e)=>setCatalogId(e.target.value)} name="" id="">
    {     
      catalog.map((e)=>{
        return <option key={e.id} value={e.id}>{e.name}</option>
      })
    }
</select>
      <div className="grid grid-cols-3">
        {
          data.map((el)=>{
              return (
               
              <div key={el.id} className="w-[300px] p-6">
                <img className="w-[300px]" src={el.image} alt="" />
                <h1 >{el.name}</h1>
                <span className="font-bold">{el.price} <span>{el.currency}</span></span>
                <p>{`99 ${el.unit}`}</p>
                <p>{el.inStock?"For Sale":"Sold"}</p>
                <p>{el.discount?"huge dsicount":"no discount"}</p>
                <Link to={`/products/${el.id}`} className="bg-blue-400 text-white p-2 rounded-xl">More info</Link>
              </div>
  
              )
          })
        }
      </div>
      
        <div className="flex justify-center items-center gap-3 py-8">
  <Button disabled={page === 1} onClick={() => setPage(page - 1)}>
    Назад
  </Button>

  {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
    return (
      <Button
        key={num}
        variant={num === page ? "default" : "outline"}
        onClick={() => setPage(num)}
      >
        {num}
      </Button>
    )
  })}

  <Button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
    Вперёд
  </Button>
</div>
    </div>
  )
}

export default Todos
