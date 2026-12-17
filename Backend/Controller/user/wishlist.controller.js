import { asyncHandler } from "../../Middleware/asyncHandler.js";
import userModel from '../../Model/UserSchema.js'
import wishlistSchema from "../../Model/wishlistSchema.js";
export const updateWishlist = asyncHandler(async(req,res)=>{
    const userId=req.user.userId
    const {productId} =req.body
    const existingUser = await userModel.findById(userId)
    if(!existingUser){
        return res.status(404).json({message:'user not found'})
    }
        if (!productId) {
        return res.status(400).json({ message: 'Product ID is required' })
    }
  let wishlist = await wishlistSchema.findOne({userId}) 
  if(!wishlist){
await wishlistSchema.create({
userId,productIds:[productId]
})
return res.status(200).json({message:'A delicious choice, saved!'})
  }
  const isProductId= wishlist.productIds.find((item)=>productId.toString()===item.toString())
  if(!isProductId){
 wishlist.productIds.push(productId)
 console.log(wishlist,'when no product')
 await wishlist.save()
 return res.status(200).json({
        message: 'A delicious choice, saved!'
    })
  }
   wishlist.productIds = wishlist.productIds.filter((item)=>productId.toString()!==item.toString())
    await wishlist.save()
    
    return res.status(201).json({message:'Your dish has been removed from your favourites.'})
})
export const fetchWishlist = asyncHandler(async(req,res)=>{
const userId = req.user.userId
const existingUser = await userModel.findById(userId)
    if(!existingUser){
        return res.status(404).json({message:'user not found'})
    }
    const wishlist = await wishlistSchema.findOne({userId}).populate("productIds")
               console.log(wishlist)

    if(!wishlist){
        return res.status(404).json({message:"Oops! We couldn't find your wishlist."})
    }
    return res.status(200).json({wishlist})

})