import mongoose from "mongoose";
const reservation = new mongoose.Schema({
    user:{
type:mongoose.Schema.Types.ObjectId,ref:'restaurantusers',default:null
    },
    name:{
        type:String,required:true
    },phone:{
        type:String,required:true
    },guest:{
        type:String,required:true
    },date:{
        type:Date,required:true
    },time:{
        type:String,required:true
    },  status: {
        type: String,
        enum: ['pending', 'confirmed', 'completed', 'cancelled'],
        default: 'pending'}
    ,note:{
        type:String,trim:true,default:' '
    },
    createdAt:Date
},{timestamps:true})
export default mongoose.model('reservation',reservation)