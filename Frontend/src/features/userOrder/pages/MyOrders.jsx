
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FaBoxOpen } from 'react-icons/fa6'
import { IoArrowForward } from 'react-icons/io5'
import { useOrders } from '../hooks/orderHooks'
import OrderCard from '../components/OrderCard'

const MyOrders = ({  isLoading = false }) => {
    const navigate = useNavigate()
const {data:orderData}=useOrders()
console.log(orderData)
const orders = orderData?.orders
  

    if (isLoading) {
        return (
            <div className="min-h-screen bg-brand flex items-center justify-center">
                <p className="font-body">Loading your orders...</p>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-brand px-4 py-10 md:px-10">
            <div className="max-w-6xl mx-auto">

                <div className="mb-10">
                    <p className="font-accent text-2xl">Your dining journey</p>
                    <h1 className="text-4xl font-heading font-semibold">
                        My Orders
                    </h1>
                    <p className="text-primary/60 mt-2 font-body">
                        Keep track of your delicious moments.
                    </p>
                </div>

                {orders?.length === 0 ? (
                    <div className="min-h-[350px] flex flex-col items-center justify-center text-center gap-4 border border-primary/10 rounded-2xl bg-white/50 p-8">
                        <FaBoxOpen className="text-5xl text-primary/40" />

                        <h2 className="text-2xl font-heading font-semibold">
                            No orders yet!
                        </h2>

                        <p className="text-primary/60 max-w-sm">
                            Your next delicious meal is just a few clicks away.
                        </p>

                        <button
                            onClick={() => navigate('/Menu')}
                            className="bg-primary text-brand px-7 py-3 rounded-full font-body"
                        >
                            Explore Menu
                        </button>
                    </div>
                ) : (
                  <OrderCard orders={orders}/>
                )}
            </div>
        </div>
    )
}

export default MyOrders
