import {api} from '../../../../axios/api'
export const fetchWishlist = async()=>{
    const res = await api.get('/wishlist/')
    return res.data
}
export const updateWishlist = async(productId)=>{
    const res = await api.post('/wishlist/update',productId)
    return res.data
}