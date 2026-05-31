import Order from "../model/orderModel.js"
import Cart from "../model/cartModel.js"
import Product from "../model/productModel.js"

const placeOrder = async (req, res) => {
    try {
        const { userId, address } = req.body
        const cart = await Cart.findOne({ userId }).populate("items.productId")
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: "cart is empty" })
        }

        // prepare order item

        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            quantity: item.quantity,
            price: item.productId.price
        }))
        const totalAmount = orderItems.reduce(
            (sum, item) => sum + item.quantity * item.price, 0
        )
        // create order 
        const newOrder =await Order.create({
            userId,
            items: orderItems,
            address,
            totalAmount,
            paymentMethod:"COD"
            
        })
        // clear cart 
        await Cart.findOneAndUpdate({ userId }, { items: [] })

        res.status(201).json({ message: "order placed successfully", newOrder })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}

export { placeOrder }