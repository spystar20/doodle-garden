import express from 'express'
import { cancelOrder, fetchUserOrders } from '../../Controller/user/order.controller.js'
import { AuthMiddleware } from '../../Middleware/middleware.js'
const router = express.Router()
router.get('/',AuthMiddleware, fetchUserOrders)
router.delete('/cancel/:orderId',AuthMiddleware,cancelOrder)
export default  router