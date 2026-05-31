import axios from "axios";

const api = axios.create({
    baseURL:"https://ecommerce-mobile-1.onrender.com/api"
})

export default api