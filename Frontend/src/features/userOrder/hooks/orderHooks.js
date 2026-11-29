import { useQuery } from "@tanstack/react-query"
import { fetchOrders } from "../api/api"

export const useOrders = ()=>{
    return useQuery({
        queryKey:['orders'],
        queryFn:()=>fetchOrders()
    })
}