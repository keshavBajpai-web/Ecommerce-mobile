import User from '../model/authModel.js'
import jwt from 'jsonwebtoken'
import bcrypt from "bcrypt"

const authSignup = async (req, res) => {
    try {
        const { name, email, password } = req.body
        if (!email || !password) {
            return res.status(404).json({ message: "all field required" })
        }
        const userExist = await User.findOne({ email })
        if (userExist) {
            return res.status(400).json({ message: "user already exist" })
        }
        const hashPassword = await bcrypt.hash(password, 10)
        const newUser = await User.create({
            name,
            email,
            password: hashPassword
        })
        res.status(201).json({ message: "signup successfully", newUser })
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}

const getSignup = async (req, res) => {
    try {
        const user = await User.find().select("-password")
        res.status(200).json({ message: "data found", user })
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}


const authLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(404).json({ message: "all field required" })
        }
        const userExist = await User.findOne({ email })
        if (!userExist) {
            return res.status(404).json({ message: "user not found" })
        }
        const isMatch = await bcrypt.compare(password, userExist.password)
        if (!isMatch) {
            return res.status(400).json({ message: "wrong password" })
        }
        const token = jwt.sign(
            { userId: userExist._id },
            process.env.secret_key,
            { expiresIn: "5d" }
        )
        res.status(200).json({
            message: "Login successfull",
            userId: userExist._id,
            token
        })
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}

export { authSignup, getSignup, authLogin }
