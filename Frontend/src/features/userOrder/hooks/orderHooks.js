import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { cancelOrder, fetchOrders } from "../api/api"

export const useOrders = ()=>{
    return useQuery({
        queryKey:['orders'],
        queryFn:()=>fetchOrders()
    })
}
export const useCancelOrder = ()=>{
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn:(orderId)=>cancelOrder(orderId),
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:['orders']})
        }
    })
}