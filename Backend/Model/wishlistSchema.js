import mongoose from 'mongoose'
const wishlistSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,ref:'restaurantusers',default:null,required:true
    },
    productIds:[{type:mongoose.Schema.Types.ObjectId,ref:'restaurantpayment',required:true}]
},{timestamps:true})

export default mongoose.model('restaruantWishlist',wishlistSchema)