import express from 'express'
import { addCart, removeCart, updateCart, getCart } from '../controller/cartController.js'

const router = express.Router()

router.post("/add", addCart)
router.post("/remove", removeCart)
router.post("/update", updateCart)
router.get("/:userId", getCart)

export default router