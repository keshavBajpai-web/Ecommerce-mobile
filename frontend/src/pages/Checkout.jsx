import React from 'react'
import api from '../api/axios'
import { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
const Checkout = () => {
    const [cart, setCart] = useState('')
    const [address, setAddress] = useState([])
    const [select, setSelect] = useState(null)

    const userId = localStorage.getItem("userId")

    const navigate = useNavigate()
    useEffect(() => {
        if (!userId) {
            navigate("/")
            return
        }
        api.get(`/cart/${userId}`).then((res) => setCart(res.data.cart))
        api.get(`/address/${userId}`).then((res) => {
            setAddress(res.data)
            setSelect(res.data.address[0])//default
        })
    }, [userId])


    const total = cart?.items?.reduce(
        (sum, item) => sum + item.productId.price * item.quantity, 0
    )
console.log(select);


    const placeOrder = async () => {
        try {
            if (!select) {
                alert("please select an address")
                return
            }
            const res = await api.post("/order/place", {
                userId,
                address:select
            })
            alert(res.data.message)
            window.dispatchEvent(new Event("cartUpdated"))
            navigate(`/order/${res.data.newOrder._id}`)
        } catch (error) {
            alert(error.response.data.message)
        }
    }


    return (
        <>
            <div className="max-w-4xl mx-auto p-6">
                <h1 className="text-3xl font-bold mb-6">Checkout</h1>

                <div className="grid md:grid-cols-2 gap-6">

                    {/* Address Section */}
                    <div className="bg-white shadow-md rounded-xl p-5">
                        <h2 className="text-xl font-semibold mb-4">
                            Select Address
                        </h2>

                        <div className="flex flex-col gap-4">
                            {address?.address?.map((item) => (
                                <label
                                    key={item._id}
                                    className="border rounded-lg p-4 cursor-pointer
                                     hover:border-black"
                                >
                                    <div className="flex gap-3 items-start">
                                        <input
                                            checked={select?._id === item._id}
                                            onChange={() => setSelect(item)}
                                            type="radio" name="address" className="mt-1" />

                                        <div>
                                            <h1 className="font-semibold text-lg">
                                                {item.fullname}
                                            </h1>

                                            <p className="text-gray-600">
                                                {item.phone}
                                            </p>

                                            <p className="text-gray-700">
                                                {item.addressLine}, {item.state},{" "}
                                                {item.city}, {item.pincode}
                                            </p>
                                        </div>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-white shadow-md rounded-xl p-5 h-fit">
                        <h2 className="text-xl font-semibold mb-4">
                            Order Summary
                        </h2>

                        <div className="flex justify-between mb-3">
                            <span>Items</span>

                            <span>
                                {cart?.items?.reduce(
                                    (sum, item) => sum + item.quantity,
                                    0
                                )}
                            </span>
                        </div>

                        <div className="flex justify-between text-lg font-semibold border-t pt-3">
                            <span>Total</span>
                            <span>₹{total}</span>
                        </div>

                        <button 
                        onClick={placeOrder}
                        className="w-full bg-black text-white py-3 rounded-lg
                         mt-5 hover:opacity-90">
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Checkout
