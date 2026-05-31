import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'

import CONNECTDB from './config/db.js'
import authRoute from './router/authRoute.js'
import productRoute from './router/productRoute.js'
import cartRoute from './router/cartRoute.js'
import addressRoute from './router/addressRoute.js'
import orderRoute from './router/orderRoute.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 3200
const __dirname = path.resolve()

const corsOption = {
    origin: "https://ecommerce-mobile-1.onrender.com",
    credentials: true
}

app.use(cors(corsOption))
app.use(express.json())

CONNECTDB()

// API Routes 
app.use("/api/order", orderRoute)
app.use("/api/address", addressRoute)
app.use("/api/cart", cartRoute)
app.use("/api/product", productRoute)
app.use("/api/auth", authRoute)

// Serve Frontend
app.use(express.static(path.join(__dirname, "frontend", "dist")))
 
app.use((req, res) => {
  res.sendFile(
    path.resolve(__dirname, "frontend", "dist", "index.html")
  )
})
 
app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})