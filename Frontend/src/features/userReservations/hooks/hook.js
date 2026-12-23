import { useQuery } from "@tanstack/react-query"
import { fetchReservation } from "../api/api"

export const useUserReservation = ()=>{
    return useQuery({
        queryKey:['user-reservation'],
        queryFn:()=>fetchReservation()
    })
}