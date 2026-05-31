import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import api from '../api/axios'
const ProductDetails = () => {
  const { userId } = useParams()

  const [data, setData] = useState('')
  const getData = async () => {
    try {
      const res = await api.get("/product")
      const data = res.data.product.find(
        i => i._id === userId
      )
      setData(data)
    } catch (error) {
      console.log(error.message);

    }
  }


  useEffect(() => {
    getData()
  }, [])


  return (
    <>
      <div className="max-w-5xl mx-auto mt-10 p-6 bg-white rounded-xl 
      shadow-lg flex flex-col md:flex-row gap-8">

        <img
          src={data.image}
          alt={data.title}
          className="w-full md:w-96 h-96 object-cover rounded-lg"
        />

        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-4">{data.title}</h1>

          <p className="text-2xl font-semibold text-green-600 mb-4">
            ₹{data.price}
          </p>

          <p className="text-gray-600 leading-relaxed mb-6">
            {data.description}
          </p>

          <button className="bg-blue-600 hover:bg-blue-700
           text-white px-6 py-3 rounded-lg transition">
            Add to Cart
          </button>
        </div>

      </div>
    </>
  )
}

export default ProductDetails
