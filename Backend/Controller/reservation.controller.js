import ReservationSchema from "../Model/ReservationSchema.js"
import {asyncHandler} from '../Middleware/asyncHandler.js'
import userSchema from '../Model/UserSchema.js'
// admin
export const getReservation = asyncHandler( async(req,res)=>{
    const { search,status,startDate,endDate }=req.query
    const filter = {}
    if(status&& status !== 'all'){
        filter.status=status
    }
    if(search){
        // $or adds condition so that if user types alphabet it would search in name and in digit it would search in number
        filter.$or=[
            {name:{$regex:search,$options:'i'}},
            {phone:{$regex:search,$options:'i'}}
        ]
    }
    if(endDate||startDate){
if(startDate){
    const startDate = new Date(startDate)
    filter.date.$gte=startDate
}
if(endDate){
    const nextDate = new Date(endDate)
    nextDate.setDate(nextDate.getDate()+1)
    filter.date.$lt=nextDate
}
    }
        const reservation = await ReservationSchema.find(filter).sort({date:1,time:1})
        return res.status(200).json({message:'reservation sent',reservation})
   
})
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
const reservationTime = new Date(time)
if(isNaN(reservationDate.getTime())){
      return res.status(400).json({
            message: "Please provide a valid date"
        })
}
if(isNaN(reservationTime.getTime())){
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
if(selectedDateIST===todayIST && reservationTime <= new Date()){
  return res.status(400).json({message:'Please select a future reservation time.'})
}
const formatedTime = reservationTime.toLocaleTimeString('en-IN',{
    hour:'2-digit',minute:'2-digit',hour12:true,timeZone:'Asia/Kolkata'
})
const user = req.user.userId
const newReservation = await ReservationSchema.create({
    user,name,phone,guest,date:reservationDate,time:formatedTime,note
})

return res.status(201).json({message:'table reserved successfully',  reservation: newReservation})
 }  )