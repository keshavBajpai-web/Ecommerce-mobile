import React from 'react'
import api from '../api/axios'
import { useState } from 'react'
import {useNavigate} from 'react-router'
const CheckoutAddress = () => {

  const navigate = useNavigate()

  const [form, setForm] = useState({
    fullname: "",
    addressLine: "",
    phone: "",
    state: "",
    city: "",
    pincode: ""
  })
  const userId = localStorage.getItem("userId")
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }


  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post("/address/add", {
        ...form,
        userId
      })
      setForm({
        fullname: "",
        addressLine: "",
        phone: "",
        state: "",
        city: "",
        pincode: ""
      })
      alert(res.data.message)
      navigate("/checkout")
    } catch (error) {
      alert(error.response.data.message)
    }
  }


  return (
    <>
      <div className="max-w-md mx-auto mt-10 p-6 rounded-xl shadow-lg bg-white">
        <h1 className="text-2xl font-bold text-center mb-6">
          Delivery Address
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <input
            name="fullname"
            value={form.fullname}
            onChange={handleChange}
            type="text"
            placeholder="Enter fullname"
            className="border p-3 rounded-md outline-none focus:border-black"
          />

          <input
            name="addressLine"
            value={form.addressLine}
            onChange={handleChange}
            type="text"
            placeholder="Enter addressLine"
            className="border p-3 rounded-md outline-none focus:border-black"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            type="number"
            placeholder="Enter phone"
            className="border p-3 rounded-md outline-none focus:border-black"
          />

          <input
            name="state"
            value={form.state}
            onChange={handleChange}
            type="text"
            placeholder="Enter state"
            className="border p-3 rounded-md outline-none focus:border-black"
          />

          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            type="text"
            placeholder="Enter city"
            className="border p-3 rounded-md outline-none focus:border-black"
          />

          <input
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            type="number"
            placeholder="Enter pincode"
            className="border p-3 rounded-md outline-none focus:border-black"
          />

          <button
            type="submit"
            className="bg-black text-white p-3 rounded-md hover:opacity-90"
          >
            Save Address
          </button>
        </form>
      </div>
    </>
  )
}

export default CheckoutAddress
