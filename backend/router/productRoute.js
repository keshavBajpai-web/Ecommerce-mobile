import express from 'express'
import {
    createProduct, getProduct,
    updateProduct, deleteProduct
} from '../controller/productController.js'
const router = express.Router()

router.get("/",getProduct)
router.post("/add",createProduct)
router.put("/edit/:id",updateProduct)
router.delete("/delete/:id",deleteProduct)

export default router

