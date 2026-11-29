import { api } from "../../../../axios/api"

export const fetchOrders = async()=>{
    const res = await api.get('/user/order/')
    return res.data
}