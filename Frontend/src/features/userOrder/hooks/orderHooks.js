import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { cancelOrder, fetchOrders } from "../api/api"
import Swal from 'sweetAlert2'

export const useOrders = ()=>{
    return useQuery({
        queryKey:['orders'],
        queryFn:()=>fetchOrders()
    })
}
export const useCancelOrder = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (orderId) => cancelOrder(orderId),

        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['orders'] })

            Swal.fire({
                title: 'Order Cancelled!',
                text: 'Your order has been cancelled successfully.',
                icon: 'success',
                iconColor: '#52734D',
                background: '#FFFFF8',
                color: '#000000',
                confirmButtonText: 'Got it!',
                confirmButtonColor: '#000000',
            borderRadius:'3px'
            })
        },

        onError: () => {
            Swal.fire({
                title: 'Oops!',
                text: 'We could not cancel your order. Please try again.',
                icon: 'error',
                background: '#FFFFF8',
                color: '#000000',
                confirmButtonColor: '#000000'
            })
        }
    })
}