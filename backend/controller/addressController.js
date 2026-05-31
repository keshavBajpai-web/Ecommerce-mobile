import Address from '../model/addressModel.js'

const saveAddress = async (req, res) => {
    try {
        const { fullname, city, state } = req.body
        if (!fullname || !city || !state) {
           return res.status(400).json({ message: "all field required" })
        }
        const address = await Address.create(req.body)
        res.status(201).json({message:"address saved",address})
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}

const getAddress = async (req, res) => {
    const {userId} = req.params
    try {
        const address = await Address.find({userId:userId})
        res.status(200).json({message:"address found",address})
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}

export { saveAddress, getAddress }
