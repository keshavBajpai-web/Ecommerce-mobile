import mongoose from 'mongoose'

const addressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    fullname: String,
    addressLine: String,
    phone: Number,
    state: String,
    city: String,
    pincode: Number
}, {
    timestamps: true
})

export default mongoose.model("Address",addressSchema)