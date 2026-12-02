import { Button } from "@/components/ui/button"
import axios from "axios";
import { useEffect, useState } from "react";




const Todos = () => {
  const productApi = "https://test-swagger-2ph6.onrender.com/products"
  const catalogApi = "https://test-swagger-2ph6.onrender.com/catalogs"

  const [data, setData] = useState<any>([])
  const [total, setTotal] = useState(1)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  // const [catalog, setCatalog] = useState([])
  // const [search, setSearch] = useState("")




  async function getProducts() {
    try {
      const {data} = await axios.get(productApi, {
        params: {page, limit:9,totalPages,total},
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        }
      })
      setData(data.data)
    } catch (error) {
      console.error(error);
    }
  }



  useEffect(()=>{
    getProducts()
    setTotalPages(Math.ceil(total/9))
  },[])


  return (
    <div>
      {/* <select onChange={()=> }>
        {
          catalog.map((el:any)=>{
            return <option value={el.id}>{el.catalog}</option>
          })
        }
      </select> */}
    <div className="grid grid-cols-3">
      {
        data.map((el)=>{
          return (
            <div key={el.id} className="w-[400px] flex flex-col items-center">
                <img className="w-[400px]" src={el.image} alt="" />
                <h1>{el.name}</h1>
                <p>{el.price}</p>
                <p>99 `${el.unit}`</p>
                <p>{el.discount?"Huge Discount":"NO Discount"}</p>
                <Button onClick={()=>{window.location.href=`/products/${el.id}`}}>More Info</Button>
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
