import {  useMutation, useQueryClient } from "@tanstack/react-query"
import { editProfile } from "../api/api"
import { toast } from "sonner"

export const useEditProfile = ()=>{
    const queryClient =  useQueryClient()
    return useMutation({
mutationFn:(payload)=>editProfile(payload),
onSuccess:(res)=>{
 queryClient.invalidateQueries({queryKey:['userInfo']}),
toast.success(res.data.message)
},
     onError: (err) => {
            toast.error(err.response?.data?.message || 'Profile update failed')
        }
    })
}