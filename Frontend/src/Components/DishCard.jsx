
import { IoStar } from 'react-icons/io5'
import { ImSpinner8, ImSpoonKnife } from "react-icons/im"
import { Link, useNavigate } from 'react-router-dom'
import { FaCartPlus, FaRegHeart, FaHeart } from 'react-icons/fa6'
import { motion } from 'motion/react'
import React from 'react'
import { BsFillCartCheckFill } from "react-icons/bs";
import { useAddToCart } from '../features/cart/hooks/cartHooks'
import { useUpdateWishlist } from '../features/wishlist/hooks/hooks'
const DishCard = ({ image, link, category, price, title, desc, rating, Isveg,isAdded,isWishlisted ,productId}) => {
const {mutate:addToCart,isPending} = useAddToCart()
const {mutate:updateWishlist}=useUpdateWishlist()
const navigate = useNavigate()
const handleBuyNow = () => {
    navigate('/checkout', {
        state: {
            orderSource: 'direct',
            product: {
                _id: productId,
                image,
                title,
                price
            },
            quantity: 1
        }
    })
}
const handleCart = () => {
      if (!productId) return
    addToCart({ product:productId, quantity:1 })
}
const handleWishlist = ()=>{
  if(!productId) return
updateWishlist({productId})
}
  return (
    <div className="flex flex-col group w-[300px] overflow-hidden rounded-xl border bg-brand border-primary backdrop-blur-2xl p-1">
      <div className="relative">
        <Link to={link}>
          <img
            src={image}
            className="h-[280px] w-full object-cover transition-transform rounded-2xl duration-300 group-hover:scale-105"
            alt={title}
          />
          <span className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-primary/60 px-3 py-1 text-sm text-brand backdrop-blur-md">
            <ImSpoonKnife />
            {category}
          </span>
        </Link>

        <div className="absolute bottom-3 right-3 flex gap-2">

       <motion.button
    type="button"
    onClick={handleWishlist}
    whileTap={{ scale: 0.75 }}
    whileHover={{ scale: 1.1 }}
    transition={{ type: "spring", stiffness: 500, damping: 15 }}
    aria-label={isWishlisted ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
    className={`flex items-center justify-center rounded-full p-2 text-lg backdrop-blur-md transition-colors duration-300 cursor-pointer ${
        isWishlisted
            ? 'bg-red-500 text-white'
            : 'bg-primary/60 text-brand hover:bg-brand hover:text-red-500'
    }`}
>
    <motion.span
        key={isWishlisted ? 'wishlisted' : 'not-wishlisted'}
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 12 }}
    >
        {isWishlisted ? <FaHeart /> : <FaRegHeart />}
    </motion.span>
</motion.button>
{isAdded?(    <button
        type="button"
        className="flex items-center gap-2 rounded-full bg-primary/60 p-2 text-sm text-brand cursor-default"
        aria-label={`${title} is already in your cart`}
    >
        <BsFillCartCheckFill />
    </button>):( 
 <motion.button
    type="button"
    onClick={handleCart}
    disabled={isPending}
    whileTap={!isPending ? { scale: 0.8, rotate: -12 } : {}}
    whileHover={!isPending ? { scale: 1.1 } : {}}
    transition={{ type: "spring", stiffness: 500, damping: 15 }}
    className={`flex items-center justify-center rounded-full bg-primary/60 p-2 text-sm text-brand backdrop-blur-md ${
        isPending ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
    }`}
    aria-label={isPending ? `Adding ${title} to cart` : `Add ${title} to cart`}
>
    {isPending ? (
        <ImSpinner8 className="animate-spin" />
    ) : (
        <FaCartPlus />
    )}
</motion.button>)}
         
        </div>

        <span className="absolute right-3 top-3 rounded-full bg-primary/60 px-3 py-1 font-semibold text-brand">
          $ {price}
        </span>
      </div>

      <div className="flex flex-col gap-3 p-4">
        <Link to={link}>
          <h2 className="font-body text-xl font-semibold text-primary">
            {title}
          </h2>
          <p className="line-clamp-2 text-sm text-primary/80 mt-2">
            {desc}
          </p>
        </Link>

        <div className="flex items-center justify-between">
          {Isveg ? (
            <div className="flex h-4 w-4 items-center justify-center border border-green-600">
              <div className="h-2 w-2 rounded-full bg-green-600"></div>
            </div>
          ) : (
            <div className="flex h-4 w-4 items-center justify-center border border-red-600">
              <div className="h-2 w-2 rounded-full bg-red-600"></div>
            </div>
          )}

          <div className="flex items-center gap-1 rounded-full bg-yellow-500/20 text-primary px-3 py-0.5 text-sm">
            <IoStar />
            {rating}
          </div>
        </div>

        <div>
          <button onClick={handleBuyNow} className="w-full cursor-pointer border-primary text-brand rounded-full bg-primary py-2 text-sm font-medium font-body">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default DishCard
