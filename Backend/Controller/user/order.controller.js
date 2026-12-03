import { asyncHandler } from "../../Middleware/asyncHandler.js";
import orderSchema from "../../Model/orderSchema.js";

export const fetchUserOrders = asyncHandler(async(req,res)=>{
const userId = req.user.userId
const existingOrders = await orderSchema.find({userId:userId}).populate('items.productId')
if(!existingOrders){
    return res.status(404).json({message:'no orders found'})
}
return res.status(200).json({orders:existingOrders})
})
export const cancelOrder = asyncHandler(async(req,res)=>{
    
    const orderId = req.params
    
    console.log(orderId)
    const existingOrder = await orderSchema.findByIdAndDelete({_id:orderId})
    if(!existingOrder){
 return res.status(404).json({message:"order not found"})
    }
return res.status(200).json({message:"order cancelled successfully"})
})