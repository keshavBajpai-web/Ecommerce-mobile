import React from 'react'
import api from '../api/axios'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useEffect } from 'react'

const EditProduct = () => {
    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        image: ""
    })
    const { id } = useParams()

    const getData = async () => {
        try {
            const res = await api.get("/product")
            const item = res.data.product.find(
                i => i._id === id
            )
            setForm(item)
        } catch (error) {
            console.log(error.message);

        }
    }

    useEffect(() => {
        getData()
    }, [])

    // console.log(data);



    const navigate = useNavigate()
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    // console.log(form);


    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await api.put(`/product/edit/${id}`, form)
            alert(res.data.message)
            navigate("/productList")
        } catch (error) {
            alert(error.response?.data?.message)
        }
    }


    return (
        <div className='min-h-screen bg-gray-100 flex items-center justify-center p-6'>

            <div className='w-full max-w-xl bg-white p-8 rounded-2xl shadow-lg'>

                <h1 className='text-3xl font-bold text-center mb-6'>
                    Edit Product
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className='flex flex-col gap-4'
                >

                    <input
                        name='title'
                        value={form.title}
                        onChange={handleChange}
                        type="text"
                        placeholder='Enter Title'
                        className='border border-gray-300 p-3 rounded-lg outline-none focus:ring-2
           focus:ring-black'
                    />

                    <input
                        name='description'
                        value={form.description}
                        onChange={handleChange}
                        type="text"
                        placeholder='Enter Description'
                        className='border border-gray-300 p-3 rounded-lg outline-none focus:ring-2
           focus:ring-black'
                    />

                    <input
                        name='price'
                        value={form.price}
                        onChange={handleChange}
                        type="number"
                        placeholder='Enter Price'
                        className='border border-gray-300 p-3 rounded-lg outline-none focus:ring-2
           focus:ring-black'
                    />

                    <input
                        name='stock'
                        value={form.stock}
                        onChange={handleChange}
                        type="number"
                        placeholder='Enter Stock'
                        className='border border-gray-300 p-3 rounded-lg outline-none focus:ring-2
           focus:ring-black'
                    />

                    <input
                        name='category'
                        value={form.category}
                        onChange={handleChange}
                        type="text"
                        placeholder='Enter Category'
                        className='border border-gray-300 p-3 rounded-lg outline-none focus:ring-2
           focus:ring-black'
                    />

                    <input
                        name='image'
                        value={form.image}
                        onChange={handleChange}
                        type="text"
                        placeholder='Enter Image URL'
                        className='border border-gray-300 p-3 rounded-lg outline-none focus:ring-2
           focus:ring-black'
                    />

                    <button
                        type='submit'
                        className='bg-black text-white p-3 rounded-lg hover:bg-gray-800 
          transition'
                    >
                        Update
                    </button>

                </form>

            </div>

        </div>
    )
}

export default EditProduct
