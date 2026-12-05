import { asyncHandler } from "../../Middleware/asyncHandler.js";
import userSchema from '../../Model/UserSchema.js'
import bcrypt from 'bcrypt'
import { createAccessToken, createRefreshToken, verifyAccessToken, verifyRefreshToken } from "../../Utils.js/jwt.js";
import { getAccessCookieOptions, getRefreshCookieOptions } from "../../Utils.js/cookie.js";
import cartSchema from '../../Model/cartSchema.js'
export const SignUp = asyncHandler(async(req,res)=>{
const {name,email,password} = req.body
console.log(req.body)
if(!name || !email || !password){
        return res.status(403).json({message:' please fill all details'})
}
const newUser = await userSchema.findOne({email:email})
if(newUser){
    return res.status(403).json({message:'user already exist please Login'})
}
const hashPassword =await bcrypt.hash(password,10)
await userSchema.create({
    name,email,password:hashPassword
 })
return res.status(200).json({message:'user created successfully'})
})

export const Login = asyncHandler(async(req,res)=>{
    const {email,password,guestId}= req.body
    if(!email || !password){
        return res.status(403).json({message:'please fill both the fields'})
    }
    const existingUser = await userSchema.findOne({email:email})
    if(!existingUser){
                return res.status(403).json({message:'user does not exist . Please SignIn'})
    }

    const comparePass = await bcrypt.compare(password,existingUser.password)
    if(!comparePass){
        return res.status(403).json({message:'incorrect password'})
    }
    const guestCart =guestId? await cartSchema.findOne({guestId:guestId}):null
    if(guestCart){
      const existingCart = await cartSchema.findOne({userId:existingUser._id})

    if(existingCart){
        guestCart.items.forEach(item => {
    const existingItem = existingCart.items.find(existing=>existing.product.toString()===item.product.toString())
    if(existingItem){
        existingItem.quantity += item.quantity
    }else{
    existingCart.items.push({product:item.product,quantity:item.quantity})
   
}
});
 await existingCart.save()
 await cartSchema.findOneAndDelete(guestCart._id)
    }else{
 guestCart.userId=existingUser._id
 guestCart.guestId= null
 await guestCart.save()
    }
    }


const accessToken = createAccessToken({userId:existingUser._id})
const refreshToken = createRefreshToken({userId:existingUser._id})

    return res.cookie("accessToken",accessToken,getAccessCookieOptions()).cookie("refreshToken",refreshToken,getRefreshCookieOptions()).status(200).json({message:'login successfull',existingUser})
})

export const LogOut = asyncHandler(async(req,res)=>{
    

})

export const me = asyncHandler(async(req,res)=>{
   
const {accessToken,refreshToken} =req.cookies
let payload

if(accessToken){
   try{
    payload = verifyAccessToken(accessToken)
    const existingUser = await userSchema.findById(payload.userId)
return res.json({accessToken,existingUser})
   }catch(err){
      console.log(err);

return res.status(403).json({message:'access token expired'})
   }
}
try{
payload = verifyRefreshToken(refreshToken)

}catch(err){
      console.log(err)
     return res.status(401).json({
      message: "invalid or expired refresh token"
   })

}
const existingUser = await userSchema.findById(payload.userId)
const newAccessToken = createAccessToken({userId:existingUser._id})
res.cookie('accessToken',newAccessToken,getAccessCookieOptions())
return res.status(200).json({message:'token sent',existingUser})
})
export const editProfile = asyncHandler(async(req,res)=>{
    const {name,newPassword,currentPassword,email,address,type,phone}= req.body
    console.log(req.body)
    const userId = req.user.userId
  const existingUser = await userSchema.findById({_id:userId})
  if(!existingUser){
    res.status(404).json({message:"user not found"})
  }
  if(type==='Personal Information'){
    if(!name||!email){
        return res.status(400).json({message:"valid input is required"})
    }
    existingUser.name=name
      existingUser.email=email
       if(address){
    existingUser.address = address
  }
  if(phone){
    existingUser.phone=phone
  }
  }
  if(type==='Address'){
    if(!address){
        return res.status(400).json({message:'valid input is required'})
    }
    existingUser.address= address
  }
   
  if(type==='Security'){
    if(!currentPassword && !newPassword){
        return res.status(400).json({message:'Both fields are required'})
    }
    
    const comparePass =await bcrypt.compare(currentPassword,existingUser.password)
    console.log(comparePass,existingUser.password)
    if(!comparePass){
        return res.status(403).json({message:'password not matched '})
    } 
    const newHashedPassword =await bcrypt.hash(newPassword,10)
    existingUser.password= newHashedPassword
  }
await existingUser.save()
return res.status(200).json({message:"profile updated"})
})