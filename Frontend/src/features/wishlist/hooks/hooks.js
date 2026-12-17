import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { fetchWishlist, updateWishlist } from "../apis/api"

export const useWishlist = ()=>{
return useQuery({
    queryKey:['wishlist'],
    queryFn:()=>fetchWishlist()
})
}

export const useUpdateWishlist = ()=>{
    const queryClient =useQueryClient()
    return useMutation({
        mutationFn:(productId)=>updateWishlist(productId),
        onSuccess:()=>{
queryClient.invalidateQueries({queryKey:['wishlist']})
        }
    })
}