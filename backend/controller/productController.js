import Product from '../model/productModel.js'

const createProduct = async (req, res) => {
    try {
        const { title, price, stock } = req.body
        if (!title || !price || !stock) {
            return res.status(400).json({ message: "all field required" })
        }
        const user = await Product.create(req.body)
        res.status(201).json({ message: "user created successfully", user })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}

const getProduct = async (req, res) => {
    try {
        const { search, category } = req.query
        const filter = {}
        if (search) {
            filter.title = { $regex: search, $options: "i" }
        }
        if (category) {
            filter.category = { $regex: category, $options: "i" }
        }
        const product = await Product.find(filter)
        res.status(200).json({ message: "user found", product })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}
const updateProduct = async (req, res) => {
    const { id } = req.params
    try {
        const product = await Product.findByIdAndUpdate(id, req.body, { new: true })
        res.status(200).json({ message: "product updated", product })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}
const deleteProduct = async (req, res) => {
    const { id } = req.params
    try {
        const product = await Product.findByIdAndDelete(id)
        res.status(200).json({ message: "user deleted", product })
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}

export { createProduct, getProduct, updateProduct, deleteProduct }
