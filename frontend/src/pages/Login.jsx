import React from 'react'
import { useState } from 'react'
import api from "../api/axios"
import { NavLink, useNavigate } from 'react-router'
const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: ""
  })

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post("/auth/login", form)
      alert(res.data?.message)
      // console.log(res.data);
      localStorage.setItem("userId", res.data.userId)
      localStorage.setItem("token", res.data.token)
      navigate("/")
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
          Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className='flex flex-col gap-4 mb-2'
        >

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
            Login
          </button>

        </form>
        <NavLink
          to={"/signup"}>
          Signup
        </NavLink>
      </div>

    </div>
  )
}

export default Login
