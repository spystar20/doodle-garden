import mongoose from 'mongoose'
const wishlistSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,ref:'restaurantusers',default:null,required:true
    },
    productId:{type:mongoose.Schema.Types.ObjectId,ref:'restaurantpayment',required:true}
},{timestamps:true})
export default mongoose.model('')