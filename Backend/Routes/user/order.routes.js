import express from 'express'
import { fetchUserOrders } from '../../Controller/user/order.controller.js'
import { AuthMiddleware } from '../../Middleware/middleware.js'
const router = express.Router()
router.get('/',AuthMiddleware, fetchUserOrders,)
export default  router