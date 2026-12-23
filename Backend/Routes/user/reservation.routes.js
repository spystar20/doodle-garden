import { createReservation, getUserReservation } from '../../Controller/reservation.controller.js'
import {AuthMiddleware} from '../../Middleware/middleware.js'
import express, { Router } from 'express'
const router = express.Router()

router.post('/create',AuthMiddleware,createReservation)
router.get('/',AuthMiddleware, getUserReservation)
export default router