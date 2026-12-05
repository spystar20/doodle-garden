import { useMutation } from "@tanstack/react-query"
import { editProfile } from "../api/api"

export const useEditProfil = ()=>{
    return useMutation({
mutationFn:(payload)=>editProfile(payload),
onSuccess
    })
}