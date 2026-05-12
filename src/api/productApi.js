import { api } from "./axios"

export const fetchProducts = async (url) =>{
        const res = await api.get(url)
        return res.data
    }