import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import { Link } from 'react-router'
const Cart = () => {
  const [cart, setCart] = useState(null)
  const userId = localStorage.getItem("userId")
  const getCart = async () => {
    try {
      if (userId) {
        const res = await api.get(`/cart/${userId}`)
        setCart(res.data.cart)
      }
    } catch (error) {
      console.log(error.message);

    }
  }



  useEffect(() => {
    getCart()
  }, [])

  const total = cart?.items?.reduce(
    (sum, item) => sum + item.productId.price * item.quantity, 0
  )

  const updateCart = async (productId, quantity) => {
    try {
      if (quantity === 0) {
        return removeCart(productId)
      }
      await api.post("/cart/update", {
        userId,
        productId,
        quantity
      })
      getCart()
      window.dispatchEvent(new Event("cartUpdated"))
    } catch (error) {
      alert(error.response?.data?.message)
    }
  }

  const removeCart = async (productId) => {
    try {
      await api.post("/cart/remove", {
        userId,
        productId
      })
      getCart()
      window.dispatchEvent(new Event("cartUpdated"))
    } catch (error) {
      alert(error.response.data.message)
    }
  }
  // console.log(cart);

  if (!cart) {
    return <div>Loading...</div>
  }

  return (
    <>
      <div className='min-h-screen bg-gray-100 p-6'>

        <h1 className='text-3xl font-bold mb-6 text-center'>
          Shopping Cart
        </h1>
        {
          cart.items.length === 0 ? (
            <div className='flex justify-center text-xl font-bold'>
              your cart is empty
            </div>
          ) : (

            <div className='grid lg:grid-cols-3 gap-8'>

              {/* Cart Items */}
              <div className='lg:col-span-2 space-y-6'>

                {
                  cart?.items?.map((item) => (
                    <div
                      key={item._id}
                      className='bg-white rounded-2xl shadow-md p-5 flex flex-col 
                  sm:flex-row gap-5 items-center hover:shadow-xl transition duration-300'
                    >

                      {/* Image */}
                      <img
                        src={item.productId.image}
                        alt=""
                        className='w-40 h-40 object-cover rounded-xl'
                      />

                      {/* Info */}
                      <div className='flex-1 w-full'>

                        <h2 className='text-xl font-semibold mb-2'>
                          {item.productId.title}
                        </h2>

                        <p className='text-green-600 text-2xl font-bold mb-4'>
                          ₹{item.productId.price}
                        </p>

                        {/* Quantity */}
                        <div className='flex items-center gap-4 mb-4'>

                          <button
                            onClick={() => updateCart(item.productId._id, item.quantity - 1)}
                            className='w-10 h-10 rounded-full bg-gray-200 text-xl hover:bg-black 
                        hover:text-white transition'
                          >
                            -
                          </button>

                          <span className='text-lg font-semibold'>
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => updateCart(item.productId._id, item.quantity + 1)}
                            className='w-10 h-10 rounded-full bg-gray-200 text-xl 
                      hover:bg-black hover:text-white transition'
                          >
                            +
                          </button>

                        </div>

                        {/* Bottom */}
                        <div className='flex items-center justify-between'>

                          <button
                            onClick={() => removeCart(item.productId._id)}
                            className='px-5 py-2 bg-red-500 text-white rounded-xl
                       hover:bg-red-600 transition'
                          >
                            Remove
                          </button>

                          <h2 className='text-xl font-bold'>
                            ₹{item.productId.price * item.quantity}
                          </h2>

                        </div>

                      </div>

                    </div>
                  ))
                }

              </div>

              {/* Summary */}
              <div className='bg-white rounded-2xl shadow-md p-6 h-fit sticky top-24'>

                <h2 className='text-2xl font-bold mb-6'>
                  Order Summary
                </h2>

                <div className='flex justify-between mb-4 text-lg'>
                  <span>Total</span>
                  <span className='font-bold'>₹{total}</span>
                </div>

                <Link to={"/checkoutAddress"}
                  className='block text-center w-full bg-black text-white py-3 
            rounded-xl hover:bg-gray-800 transition'
                >
                  Checkout
                </Link>

              </div>

            </div>
          )
        }
      </div>
    </>
  )
}

export default Cart
