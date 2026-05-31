import React from 'react'
import { useState } from 'react'
import api from "../api/axios"
import { NavLink } from 'react-router'
const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  })


  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post("/auth/signup", form)
      alert(res.data?.message)
      setForm({
        name: "",
        email: "",
        password: ""
      })
    } catch (error) {
      alert(error.response.data.message)
    }
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }


  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100'>

      <div className='w-full max-w-md bg-white p-8 rounded-2xl shadow-lg'>

        <h1 className='text-3xl font-bold text-center mb-6'>
          Signup
        </h1>

        <form
          onSubmit={handleSubmit}
          className='flex flex-col gap-4 mb-2'
        >

          <input
            onChange={handleChange}
            name='name'
            value={form.name}
            type="text"
            placeholder='Enter Name'
            className='border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-black'
          />
          <input
            onChange={handleChange}
            name='email'
            value={form.email}
            type="text"
            placeholder='Enter Email'
            className='border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-black'
          />

          <input
            onChange={handleChange}
            name='password'
            value={form.password}
            type="password"
            placeholder='Enter Password'
            className='border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-black'
          />

          <button
            type='submit'
            className='bg-black text-white p-3 rounded-lg hover:bg-gray-800 transition'
          >
            Signup
          </button>

        </form>
      <NavLink 

      to={"/login"}>
        Login
      </NavLink>
      </div>

    </div>
  )
}

export default Signup
