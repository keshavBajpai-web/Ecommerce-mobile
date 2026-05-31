import React, { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import api from '../api/axios'

const Navbar = () => {
    const [cart, setCart] = useState(0)

    const userId = localStorage.getItem("userId")



    useEffect(() => {
        const getCart = async () => {
            try {
                const res = await api.get(`/cart/${userId}`)
                const item = res.data?.cart?.items
                const total = item.reduce(
                    (sum, item) => sum + item.quantity, 0
                )
                setCart(total)
            } catch (error) {
                console.log(error.message);

            }
        }
        getCart()

        const loadCart = () => getCart()
        window.addEventListener("cartUpdated", loadCart)
        return () => {
            window.removeEventListener("cartUpdated", loadCart)
        }
    }, [userId])


    // console.log(cart);

    const navigate = useNavigate()

    const logout = () => {
        localStorage.clear()
        setCart(0)
        navigate("/login")
    }



    return (
        <>
            <div className='flex items-center justify-between px-8 py-4 bg-black
         text-white shadow-lg sticky top-0 z-50'>

                {/* Logo */}
                <Link
                    to={"/"}
                    className='text-2xl font-bold tracking-wide
                 hover:text-gray-300 transition'
                >
                    Keshav Store
                </Link>

                {/* Right Side */}
                <div className='flex items-center gap-6'>

                    {/* Cart */}
                    <Link
                        to={"/cart"}
                        className='relative text-3xl hover:scale-110
                     transition duration-300'
                    >
                        🛒
                        {
                            cart > 0 && (
                                <span className='absolute -top-2 -right-3 bg-red-500
                     text-white text-xs w-5 h-5 flex items-center justify-center rounded-full'>
                                    {cart}
                                </span>
                            )
                        }
                    </Link>

                    {/* Buttons */}
                    {
                        !userId ? (
                            <div className='flex gap-3'>

                                <button className='px-5 py-2 rounded-xl border border-white
                             hover:bg-white hover:text-black transition duration-300'>
                                    <NavLink to={"/login"}>
                                        Login
                                    </NavLink>
                                </button>

                                <button className='px-5 py-2 rounded-xl bg-white text-black
                             hover:bg-gray-200 transition duration-300'>
                                    <NavLink to={"/signup"}>
                                        Signup
                                    </NavLink>
                                </button>

                            </div>
                        ) : (
                            <div>
                                <button
                                    onClick={logout}
                                    className='px-5 py-2 rounded-xl bg-red-500 
                            hover:bg-red-600 transition duration-300'>
                                    Logout
                                </button>
                            </div>
                        )
                    }

                </div>

            </div>
        </>
    )
}

export default Navbar
