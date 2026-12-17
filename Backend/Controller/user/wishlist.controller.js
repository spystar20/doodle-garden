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
  const wishlist = await wishlistSchema.findOne({productId}) 
  if(!wishlist){
await wishlistSchema.create({
userId,productIds:[productId]
})
return res.status(200).json({message:'A delicious choice, saved!'})
  }
  const isProductId= wishlist.productIds.find((item)=>productId.toString()===item.toString())
  if(!isProductId){
 wishlist.productIds.push(productId)
 await wishlist.save()
  }
   wishlist = wishlist.productIds.filter((item)=>productId.toString()!==item.toString())
    await wishlist.save()
    return res.status(201).json({message:'Your food favourites have been updated.'})
})
export const fetchWishlist = asyncHandler(async(req,res)=>{
const userId = req.user.userId
const existingUser = await userModel.findById(userId)
    if(!existingUser){
        return res.status(404).json({message:'user not found'})
    }
    const wishlist = await wishlistSchema.find({userId}).populate({productIds})
               console.log(wishlist)

    if(!wishlist){
        return res.status(404).json({message:"Oops! We couldn't find your wishlist."})
    }
    return res.status(200).json({wishlist})

})