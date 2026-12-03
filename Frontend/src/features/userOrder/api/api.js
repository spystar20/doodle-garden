import { api } from "../../../../axios/api"

export const fetchOrders = async()=>{
    const res = await api.get('/user/order/')
    return res.data
}
export const cancelOrder = async(orderId)=>{
    console.log(orderId)
    const res = await api.delete(`/user/order/cancel/${orderId}`)
    return res.data
}