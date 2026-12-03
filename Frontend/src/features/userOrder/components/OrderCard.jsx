
import React from 'react'
import { IoArrowForward, IoCloseOutline } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'
import { useCancelOrder } from '../hooks/orderHooks'
import Swal from 'sweetAlert2'
const OrderCard = ({ orders }) => {
    const navigate = useNavigate()
     const {mutate:cancelOrder,isPending:isCancelling}=useCancelOrder()
  const handleCancellation = async (orderId) => {
    const result = await Swal.fire({
        title: 'Cancel your order?',
        text: 'Are you sure you want to cancel this order?',
        icon: 'warning',
        iconColor: '#b45309',
        background: '#FFFFF8',
        color: '#000000',
        showCancelButton: true,
        confirmButtonText: 'Yes, cancel it',
        cancelButtonText: 'Keep my order',
        confirmButtonColor: '#000000',
        cancelButtonColor: '#a8a29e',
        reverseButtons: true,
        focusCancel: true,
        buttonsStyling: true,
    })

    if (result.isConfirmed) {
        cancelOrder(orderId)
    }
}
    const getStatusStyle = (status) => {
        const styles = {
            placed: 'bg-blue-50 text-blue-700',
            preparing: 'bg-amber-50 text-amber-700',
            ready: 'bg-purple-50 text-purple-700',
            delivered: 'bg-green-50 text-green-700',
            cancelled: 'bg-red-50 text-red-700'
        }

        return styles[status?.toLowerCase()] || 'bg-gray-100 text-gray-600'
    }

    return (
        <div className="grid grid-cols-1 gap-7">
            {orders?.map((order) => (
                <article
                    key={order._id}
                    className="bg-[#FFFFF8] rounded-2xl overflow-hidden border border-primary/10 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                    {/* Top section */}
                    <div className="px-6 py-5 md:px-8 flex flex-wrap justify-between items-center gap-4">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.25em] text-primary/45 mb-2">
                                Your order
                            </p>
                            <h3 className="font-heading text-xl tracking-wide">
                                #{order._id.slice(-8).toUpperCase()}
                            </h3>
                            <p className="text-xs text-primary/45 mt-1">
                                {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric'
                                })}
                            </p>
                        </div>

                        <div className="text-right">
                            <span className={`inline-flex px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest font-semibold ${getStatusStyle(order.orderStatus)}`}>
                                {order.orderStatus}
                            </span>
                            <p className="text-xs text-primary/45 capitalize mt-2">
                                {order.paymentType} payment · {order.paymentStatus || 'Pending'}
                            </p>
                        </div>
                    </div>

                    <div className="mx-6 md:mx-8 border-t border-dashed border-primary/15" />

                    {/* Items */}
                    <div className="px-6 py-6 md:px-8">
                        <div className="flex flex-col gap-5">
                            {order.items?.map((item, index) => (
                                <div
                                    key={item._id || index}
                                    className="flex items-center gap-4"
                                >
                                    <div className="w-[68px] h-[68px] rounded-xl overflow-hidden bg-primary/5 shrink-0">
                                        {item.productId?.image ? (
                                            <img
                                                src={item.productId.image}
                                                alt={item.title}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-xs text-primary/30">
                                                Food
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-semibold">
                                            {item.title}
                                        </h4>
                                        <p className="text-xs text-primary/45 mt-1">
                                            {item.quantity} × ₹{item.price}
                                        </p>
                                    </div>

                                    <p className="text-sm font-medium whitespace-nowrap">
                                        ₹{item.price * item.quantity}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom section */}
                    <div className="bg-primary text-brand px-6 py-5 md:px-8 flex flex-wrap justify-between items-center gap-4">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-brand/50">
                                Order Total
                            </p>
                            <p className="text-2xl font-heading mt-1">
                                ₹{order.amount}
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            {order.orderStatus?.toLowerCase() === 'placed' && (
                          <button
    type="button"
    disabled={isCancelling}
    onClick={() => handleCancellation(order._id)}
    className="flex items-center gap-2 border border-cancel/80 text-red-300 rounded-full px-4 py-3 text-xs uppercase tracking-wider hover:bg-cancel hover:text-white hover:border-cancel transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
>
    <IoCloseOutline className="text-base" />
    {isCancelling ? 'Cancelling...' : 'Cancel Order'}
</button>
                            )}

                            <button
                                onClick={() => navigate(`/my-orders/${order._id}`)}
                                className="group flex items-center gap-3 border border-brand/30 rounded-full px-5 py-3 text-xs uppercase tracking-wider hover:bg-brand hover:text-primary transition-all duration-300"
                            >
                                View Order
                                <IoArrowForward className="text-base group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    )
}

export default OrderCard
