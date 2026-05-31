import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { Link } from 'react-router'

const Home = () => {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [data, setData] = useState([])

  const userId = localStorage.getItem("userId")

  const getData = async () => {
    try {
      const res = await api.get(`/product?search=${search}&category=${category}`)
      setData(res.data.product)
    } catch (error) {
      console.log(error.message);

    }
  }

  useEffect(() => {
    getData()
  }, [search, category])
  // console.log(data);

  const AddToCart = async (productId) => {
    try {
      const res = await api.post("/cart/add", {
        userId,
        productId
      })
      getData()
      window.dispatchEvent(new Event("cartUpdated"))
      alert(res.data.message)
    } catch (error) {
      alert(error.response?.data?.message)
    }
  }



  return (
    <>
      <div className='min-h-screen bg-gray-100 p-6'>

        {/* Search + Filter */}
        <div className='flex flex-col sm:flex-row gap-4 justify-center items-center mb-10'>

          <input
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder='Search product...'
            className='w-full sm:w-80 px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-black'
          />

          <select
            onChange={(e) => setCategory(e.target.value)}
            className='w-full sm:w-52 px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-black'
          >
            <option value="">All Category</option>
            <option value="Laptop">Laptop</option>
            <option value="Mobile">Mobile</option>
            <option value="Tablet">Tablet</option>
          </select>

        </div>

        {/* Products */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>

          {
            data.map((item) => (
              <div
                key={item._id}
                className='bg-white rounded-2xl shadow-md overflow-hidden hover:translate-y-1 
              transition duration-300'
              >

                <Link to={`/productDetails/${item._id}`}>

                  <img
                    src={item.image}
                    alt=""
                    className='w-full h-56 object-cover'
                  />

                  <div className='p-4'>
                    <h1 className='text-lg font-semibold mb-2 line-clamp-1'>
                      {item.title}
                    </h1>

                    <p className='text-2xl font-bold text-green-600'>
                      ₹{item.price}
                    </p>
                  </div>

                </Link>

                <div className='p-4 pt-0'>
                  <button
                    onClick={() => AddToCart(item._id)}
                    className='w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition'>
                    Add to cart
                  </button>
                </div>

              </div>
            ))
          }

        </div>

      </div>
    </>
  )
}

export default Home
