import express from 'express'
import { authSignup ,getSignup , authLogin} from '../controller/authcontroller.js'
const router = express.Router()

router.get("/",getSignup)
router.post("/signup",authSignup)
router.post("/login",authLogin)

export default router