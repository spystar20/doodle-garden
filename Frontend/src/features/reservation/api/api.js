import { api } from "../../../../axios/api"

export const createReservation = async(formData)=>{
    const res = await api.post('/user/reservation/create',formData)
}