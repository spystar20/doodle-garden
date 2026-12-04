import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
name:{
    type:String,required:true,
},email:{
    type:String,required:true,unique:true
},password:{
    type:String,required:true,
},
phone:{
type:Number
},
address:{
    type:String,
},

})

const restaurantUser= mongoose.model("restaurantUser",userSchema)
export default restaurantUser