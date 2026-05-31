import express from 'express'
import { saveAddress ,getAddress } from '../controller/addressController.js'
const router = express.Router()

router.get("/:userId",getAddress)
router.post("/add",saveAddress)

export default router
