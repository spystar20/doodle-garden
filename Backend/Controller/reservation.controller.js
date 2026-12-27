import ReservationSchema from "../Model/ReservationSchema.js"
import {asyncHandler} from '../Middleware/asyncHandler.js'
import userSchema from '../Model/UserSchema.js'
// admin
export const getReservation = async(req,res)=>{
    try{
        const reservation = await ReservationSchema.find()
        return res.status(200).json({message:'reservation sent',reservation})
    }catch(err){
        console.log(err)
    }
}
export const ReservationStatus = async(req,res)=>{
    try{
        const {reservationId} = req.params
        const {status} = req.body
        const reservation = await ReservationSchema.findById(reservationId)
        if(!reservation){
            return res.status(404).json({message:'reservation not found'})
        }
        reservation.status = status
        await reservation.save()
        return res.status(200).json({message:'status updated'})
        
    }catch(err){
                console.log(err)

                return res.status(500).json({message:'internal server error',err})

    }
}

// user functions
export const getUserReservation = asyncHandler(async(req,res)=>{
const userId = req.user.userId
const existingUser = await userSchema.findById(userId)
if(!existingUser){
    return res.status(404).json({
        message:'user not found'
    })
}
const reservation = await ReservationSchema.find({user:existingUser._id})

if(!reservation){
    return res.status(200).json({message:'no reservation yet',reservation:[]})
}
return res.status(200).json({message:'reservation fetched',reservation:reservation})

})
export const createReservation =asyncHandler( async(req,res)=>{

const {name,phone,guest,date,time,note} = req.body
if(!name|| !phone|| !guest || !date|| !time ){
    return res.status(400).json({message:"all fields are required"})
}
const reservationDate = new Date(date)
if(isNaN(reservationDate.getTime())){
      return res.status(400).json({
            message: "Please provide a valid date"
        })
}
if(isNaN(new Date(time).getTime())){
     return res.status(400).json({
            message: "Please provide a valid time"
        })
}
const today = new Date()
const todayIST = new Intl.DateTimeFormat('en-CA',{
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        timeZone: 'Asia/Kolkata'
}).format(today)
const selectedDateIST = new Intl.DateTimeFormat('en-CA',{
         year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        timeZone: 'Asia/Kolkata'
}).format(
    reservationDate
)
if(selectedDateIST < todayIST){
  return res.status(400).json({
        message: 'You cannot reserve a table for a past date.'
    })
}
if(selectedDateIST===todayIST){
    const now = new Date()
    const getSelectedMinutes = selectedDateIST.getHours() * 60 + selectedDateIST.getMinutes()
    const currentIST = new Date(now.toLocaleString('en-US',{timeZone:'Asia/Kolkata'}))
    const getCurrentMinutes = currentIST.getHours() * 60 + currentIST.getMinutes()
    if(getSelectedMinutes <=getCurrentMinutes){
          return res.status(400).json({
        message: 'Please select a future reservation time.'
    })
    }
}
const formatedTime = new Date(time).toLocaleTimeString('en-IN',{
    hour:'2-digit',minute:'2-digit',hour12:true,timeZone:'Asia/Kolkata'
})
const user = req.user.userId
const newReservation = await ReservationSchema.create({
    user,name,phone,guest,date:reservationDate,time:formatedTime,note
})

return res.status(201).json({message:'table reserved successfully',  reservation: newReservation})
 }  )