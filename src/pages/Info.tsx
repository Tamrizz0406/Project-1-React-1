import { useEffect, useState } from "react"
import axios from "axios"
import { useParams } from "react-router"

const Info = () => {

    const { id } = useParams()

    const api = `https://test-swagger-2ph6.onrender.com/products/${id}`

    const [data, setData] = useState<any>(null)


    async function getProdById() {
        try {
            const { data } = await axios.get(api, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            })

            setData(data)

        } catch (error) {
            console.error(error)
        }
    }


    useEffect(() => {
        getProdById()
    }, [id])


    return (
        <div className="max-w-[500px] mx-auto p-6 shadow-xl rounded-2xl">

            {data && (
                <div>

                    <img
                        src={data.images[0]}
                        className="w-full rounded-xl"
                        alt={data.name}
                    />

                    <h1 className="text-2xl font-bold mt-4">
                        {data.name}
                    </h1>

                    <p className="text-xl font-bold text-blue-500">
                        {data.price} {data.currency}
                    </p>

                    <p>Unit: {data.unit}</p>

                    <p>
                        {data.inStock ? "For Sale" : "Sold"}
                    </p>

                    <p>
                        {data.discount ? "Huge discount" : "No discount"}
                    </p>

                </div>
            )}

        </div>
    )
}

export default Info