import React from 'react'
import { useState } from 'react'
import api from '../api/axios'
import { useEffect } from 'react'
import { NavLink } from 'react-router'
const ProductList = () => {
  const [data, setData] = useState([])

  const getData = async () => {
    try {
      const res = await api.get("/product")
      setData(res.data.product)
    } catch (error) {
      console.log(error.message);

    }
  }

  // console.log(data);

  useEffect(() => {
    getData()
  }, [])

  const deleteProduct = async(id) => {
    const res = await api.delete(`/product/delete/${id}`)
    alert(res.data?.message)
    getData()
  }
  


  return (
    <div className='min-h-screen bg-gray-100 p-6'>

      <div className='max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-lg'>
        <div className='flex justify-between px-3'>
          <h2 className='text-3xl font-bold mb-6'>
            Product List
          </h2>
          <h2 className='text-2xl font-bold mb-6 text-blue-600'>
            <NavLink to={"/addProduct"}>
              Add Product
            </NavLink>
          </h2>
        </div>

        <div className='overflow-x-auto'>

          <table className='w-full border-collapse'>

            <thead>

              <tr className='bg-black text-white'>

                <th className='p-4 text-left'>Title</th>
                <th className='p-4 text-left'>Price</th>
                <th className='p-4 text-left'>Stock</th>
                <th className='p-4 text-left'>Actions</th>

              </tr>

            </thead>

            <tbody>

              {
                data.map((item) => (

                  <tr
                    key={item._id}
                    className='border-b hover:bg-gray-50 transition'
                  >

                    <td className='p-4'>{item.title}</td>

                    <td className='p-4'>
                      ₹ {item.price}
                    </td>

                    <td className='p-4'>
                      {item.stock}
                    </td>

                    <td className='p-4 flex gap-3'>

                      <button className='bg-blue-500 text-white px-4 py-2 rounded-lg
                       hover:bg-blue-600 transition'>
                        <NavLink to={`/EditProduct/${item._id}`}>
                        Edit
                        </NavLink>
                      </button>

                      <button
                      onClick={()=>deleteProduct(item._id)}
                      className='bg-red-500 text-white px-4 py-2 rounded-lg
                       hover:bg-red-600 transition'>
                        Delete
                      </button>

                    </td>

                  </tr>

                ))
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>
  )
}

export default ProductList
