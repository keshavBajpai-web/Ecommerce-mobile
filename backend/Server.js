import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
const port = process.env.PORT || 3200
import CONNECTDB from './config/db.js'
import authRoute from './router/authRoute.js'
import productRoute from "./router/productRoute.js"
import cartRoute from "./router/cartRoute.js"
import addressRoute from "./router/addressRoute.js"
import orderRoute from "./router/orderRoute.js"

const app = express()

app.use(cors())
app.use(express.json())

CONNECTDB()
 
app.use("/api/order", orderRoute)
app.use("/api/address", addressRoute)
app.use("/api/cart", cartRoute)
app.use("/api/product", productRoute)
app.use("/api/auth", authRoute)
app.get("/", (req, res) => {
    res.send("hello world")
})

app.listen(port, () => {
    console.log(`app is listening on port ${port}`);
})