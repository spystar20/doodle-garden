import {  useMutation, useQueryClient } from "@tanstack/react-query"
import { createReservation } from "../api/api"

export const useCreateReservation = ()=>{
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn:(formData)=>createReservation(formData),
        onSuccess:()=>{
queryClient.invalidateQueries({queryKey:['user-reservation']})
        }

    })
}