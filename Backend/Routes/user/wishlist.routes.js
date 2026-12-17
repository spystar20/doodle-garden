import express from 'express'
import { AuthMiddleware } from '../../Middleware/middleware.js'
import { fetchWishlist, updateWishlist } from '../../Controller/user/wishlist.controller.js'
const router  = express.Router()
router.get('/fetch',AuthMiddleware,fetchWishlist)
router.post('/update',AuthMiddleware,updateWishlist)

export default router