import { api } from "../../../../axios/api"

export const editProfile = async(payload)=>{
    const res = await api.put('/auth/edit/profile',payload)
    return res.data
}
