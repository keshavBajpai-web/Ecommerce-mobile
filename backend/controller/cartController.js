import Cart from '../model/cartModel.js'

const addCart = async (req, res) => {
    try {
        const { userId, productId } = req.body
        if (!userId || !productId) {
            return res.status(400).json({
                message: "userId and productId required"
            })
        }
        let cart = await Cart.findOne({ userId })

        if (!cart) {
            cart = new Cart({
                userId,
                items: [{ productId, quantity: 1 }]
            })
        } else {
            const product = cart.items.find(
                i => i.productId.toString() === productId.toString()
            )
            if (product) {
                product.quantity += 1
            } else {
                cart.items.push({ productId, quantity: 1 })
            }
        }
        await cart.save()
        res.status(201).json({ message: "added to cart", cart })

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}


const removeCart = async (req, res) => {
    try {
        const { userId, productId } = req.body
        if (!userId || !productId) {
            return res.status(400).json({ message: "all field requires" })
        }
        const cart = await Cart.findOne({ userId })

        if (!cart) {
            return res.status(404).json({ message: "cart not found" })
        }
            cart.items = cart.items.filter(
            i => i.productId.toString() !== productId.toString()
        )
        await cart.save()
        res.status(200).json({ message: "product removed from cart", cart })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }

}


const updateCart = async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body
        if (!userId || !productId || !quantity) {
            return res.status(400).json({ message: "all field required" })
        }
        const cart = await Cart.findOne({ userId })
        if (!cart) {
            return res.status(404).json({ message: "user not found" })
        }

        const product = cart.items.find(
            i => i.productId.toString() === productId.toString()
        )
        if (!product) {
            return res.status(404).json({ message: "product not found" })
        }
        product.quantity = quantity

        await cart.save()

        res.status(201).json({ message: "cart updated",cart })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}


const getCart = async (req, res) => {
    try {
        const { userId } = req.params
        const cart = await Cart.findOne({ userId }).populate("items.productId")
        if (!cart) {
            return res.status(404).json({ message: "cart not found" })
        }
        res.status(200).json({ message: "cart found", cart })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}

export {addCart , removeCart ,updateCart , getCart}



