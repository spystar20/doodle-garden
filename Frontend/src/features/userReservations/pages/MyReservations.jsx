
import React from 'react'
import { CalendarDays, Clock, Users, MapPin, Utensils, XCircle } from 'lucide-react'
import { useUserReservation } from '../hooks/hook'
import { formatDate, formatDuration } from 'date-fns'

// Replace this sample data with your API response
// const reservations = [
//   {
//     _id: '1',
//     reservationDate: '2026-12-28',
//     reservationTime: '07:30 PM',
//     guests: 4,
//     occasion: 'Birthday',
//     status: 'confirmed',
//     venue: 'Doodle’s Garden',
//     specialRequest: 'Window-side seating preferred',
//   },
//   {
//     _id: '2',
//     reservationDate: '2026-12-15',
//     reservationTime: '08:00 PM',
//     guests: 2,
//     occasion: 'Anniversary',
//     status: 'completed',
//     venue: 'Doodle’s Garden',
//     specialRequest: 'No special requests',
//   },
// ]

const statusStyles = {
  confirmed: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-600',
}

const MyReservations = () => {
    const {data}=useUserReservation()
    console.log(data)
    const reservations = data?.reservation
  const handleCancel = (reservationId) => {
    // Connect your cancel reservation API here
    console.log('Cancel reservation:', reservationId)
  }

  return (
    <section className="min-h-screen bg-brand px-4 py-10 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-10">
          <p className="mb-2 font-body text-xs uppercase tracking-[0.3em] text-gray-500">
            Your dining experience
          </p>

          <h1 className="font-heading text-3xl font-semibold text-black sm:text-4xl">
            My <span className="font-span font-normal">Reservations</span>
          </h1>

          <p className="mt-3 max-w-xl font-body text-sm text-gray-500">
            Keep track of your upcoming visits and revisit your dining experiences.
          </p>
        </div>

        {/* Reservation count */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-heading text-lg font-medium text-black">
            Your Bookings
          </h2>

          <span className="rounded-full border border-black/10 px-4 py-1.5 text-xs text-gray-600">
            {reservations?.length} Reservations
          </span>
        </div>

        {/* Reservation list */}
        {reservations?.length > 0 ? (
       

<div className="space-y-4">
  {reservations.map((reservation) => (
    <div
      key={reservation._id}
      className="rounded-2xl border border-white/10 bg-black p-5 transition-all duration-300 hover:border-white/20 sm:p-6"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-[#C7AD83]">
            Table Reservation
          </p>
          <h3 className="font-heading text-xl font-semibold text-[#FFFFF0]">
           Doodle’s Garden
          </h3>
          <p className="mt-1 text-xs text-white/40">
            #{reservation._id}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-[10px] font-medium capitalize ${
            statusStyles[reservation.status] ||
            'bg-white/10 text-[#FFFFF0]'
          }`}
        >
          {reservation.status}
        </span>
      </div>

      {/* Booking information */}
      <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-white/40">
            <CalendarDays size={15} />
            <span className="text-xs">Date</span>
          </div>
          <p className="text-sm font-medium text-[#FFFFF0]">
            {new Date(reservation.date).toLocaleDateString(
              'en-IN',
              { day: 'numeric', month: 'short', year: 'numeric', }
            )}
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2 text-white/40">
            <Clock size={15} />
            <span className="text-xs">Time</span>
          </div>
          <p className="text-sm font-medium text-[#FFFFF0]">
            {new Intl.DateTimeFormat('en-IN',{
              timeStyle:'short'
            }).format(new Date(reservation.time))}
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2 text-white/40">
            <Users size={15} />
            <span className="text-xs">Guests</span>
          </div>
          <p className="text-sm font-medium text-[#FFFFF0]">
            {reservation.guest} People
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2 text-white/40">
            <Utensils size={15} />
            <span className="text-xs">Occasion</span>
          </div>
          <p className="text-sm font-medium text-[#FFFFF0]">
            {reservation.occasion || 'Regular Dining'}
          </p>
        </div>
      </div>

      {/* Special request */}
      {reservation.specialRequest && (
        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="text-xs text-white/40">Special Request</p>
          <p className="mt-1 text-sm text-[#E5DDCE]">
            {reservation.specialRequest}
          </p>
        </div>
      )}

      {/* Footer */}
     {reservation.status === 'confirmed' && (
  <div className="mt-4 flex justify-end">
    <button
      onClick={() => handleCancel(reservation._id)}
      className="group flex items-center gap-2 rounded-full bg-[#8B2525] px-5 py-2.5 text-xs font-medium text-[#FFFFF0] shadow-sm transition-all duration-300 hover:bg-[#A83232] hover:shadow-md hover:shadow-red-950/30 active:scale-95"
    >
      <XCircle
        size={15}
        className="transition-transform duration-300 group-hover:rotate-90"
      />
      Cancel Reservation
    </button>
  </div>
)}
    </div>
  ))}
</div>


        ) : (
          /* Empty state */
          <div className="rounded-2xl border border-black/10 bg-white px-6 py-16 text-center">
            <Utensils size={35} className="mx-auto text-gray-400" />

            <h3 className="mt-5 font-heading text-xl font-semibold text-black">
              No reservations yet!
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
              Your next memorable dining experience is just a reservation away.
            </p>

            <a
              href="/booking"
              className="mt-6 inline-flex rounded-full bg-black px-6 py-3 text-sm text-white transition hover:bg-gray-800"
            >
              Book a Table
            </a>
          </div>
        )}

      </div>
    </section>
  )
}

export default MyReservations
