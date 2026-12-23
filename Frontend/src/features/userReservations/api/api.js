import { api } from "../../../../axios/api"

export const fetchReservation = async()=>{
    const res = await api.get('/user/reservation/')
    return res.data
}