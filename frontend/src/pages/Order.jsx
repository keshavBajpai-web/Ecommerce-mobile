import React from 'react'
import { useParams } from 'react-router'

const Order = () => {
  const { id } = useParams()

  const goHome = () => {
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full text-center">
        
        <div className="text-6xl mb-4">✅</div>

        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Order Confirmed!
        </h1>

        <p className="text-gray-600 mb-2">
          Thank you for your purchase.
        </p>

        <p className="text-sm text-gray-500 mb-6 break-all">
          Order ID: <span className="font-semibold">{id}</span>
        </p>

        <button
          onClick={goHome}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  )
}

export default Order