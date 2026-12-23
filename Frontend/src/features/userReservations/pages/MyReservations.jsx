
import React from 'react'
import { CalendarDays, Clock, Users, MapPin, Utensils, XCircle } from 'lucide-react'
import { useUserReservation } from '../hooks/hook'

// Replace this sample data with your API response
const reservations = [
  {
    _id: '1',
    reservationDate: '2026-12-28',
    reservationTime: '07:30 PM',
    guests: 4,
    occasion: 'Birthday',
    status: 'confirmed',
    venue: 'Doodle’s Garden',
    specialRequest: 'Window-side seating preferred',
  },
  {
    _id: '2',
    reservationDate: '2026-12-15',
    reservationTime: '08:00 PM',
    guests: 2,
    occasion: 'Anniversary',
    status: 'completed',
    venue: 'Doodle’s Garden',
    specialRequest: 'No special requests',
  },
]

const statusStyles = {
  confirmed: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  completed: 'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-600',
}

const MyReservations = () => {
    const {data}=useUserReservation()
    console.log(data)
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
            {reservations.length} Reservations
          </span>
        </div>

        {/* Reservation list */}
        {reservations.length > 0 ? (
          <div className="space-y-5">
            {reservations.map((reservation) => (
           
<div
  key={reservation._id}
  className="overflow-hidden rounded-2xl border border-white/10 bg-black shadow-lg shadow-black/10 transition duration-300 hover:border-white/20 hover:shadow-xl"
>
  {/* Card Header */}
  <div className="flex flex-col justify-between gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:px-7">
    <div>
      <div className="mb-2 flex items-center gap-2">
        <Utensils size={17} className="text-[#D6C5A5]" />

        <h3 className="font-heading text-lg font-semibold text-[#FFFFF0]">
          {reservation.venue}
        </h3>
      </div>

      <p className="text-xs text-white/50">
        Reservation ID: #{reservation._id}
      </p>
    </div>

    <span
      className={`w-fit rounded-full px-4 py-1.5 text-xs font-medium capitalize ${
        statusStyles[reservation.status] ||
        'bg-white/10 text-[#FFFFF0]'
      }`}
    >
      {reservation.status}
    </span>
  </div>

  {/* Reservation Details */}
  <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-4">

    <div className="flex items-start gap-3">
      <CalendarDays size={19} className="mt-0.5 text-[#D6C5A5]" />
      <div>
        <p className="text-xs text-white/45">Date</p>
        <p className="mt-1 text-sm font-medium text-[#FFFFF0]">
          {new Date(reservation.reservationDate).toLocaleDateString(
            'en-IN',
            { day: 'numeric', month: 'long', year: 'numeric' }
          )}
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3">
      <Clock size={19} className="mt-0.5 text-[#D6C5A5]" />
      <div>
        <p className="text-xs text-white/45">Time</p>
        <p className="mt-1 text-sm font-medium text-[#FFFFF0]">
          {reservation.reservationTime}
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3">
      <Users size={19} className="mt-0.5 text-[#D6C5A5]" />
      <div>
        <p className="text-xs text-white/45">Guests</p>
        <p className="mt-1 text-sm font-medium text-[#FFFFF0]">
          {reservation.guests} People
        </p>
      </div>
    </div>

    <div className="flex items-start gap-3">
      <MapPin size={19} className="mt-0.5 text-[#D6C5A5]" />
      <div>
        <p className="text-xs text-white/45">Occasion</p>
        <p className="mt-1 text-sm font-medium text-[#FFFFF0]">
          {reservation.occasion || 'Regular Dining'}
        </p>
      </div>
    </div>
  </div>

  {/* Special Request */}
  {reservation.specialRequest && (
    <div className="mx-5 mb-5 rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:mx-7">
      <p className="text-xs font-medium text-[#D6C5A5]">
        Special Request
      </p>

      <p className="mt-1 text-sm text-white/75">
        {reservation.specialRequest}
      </p>
    </div>
  )}

  {/* Actions */}
  {reservation.status === 'confirmed' && (
    <div className="flex justify-end border-t border-white/10 px-5 py-4 sm:px-7">
      <button
        onClick={() => handleCancel(reservation._id)}
        className="flex items-center gap-2 rounded-full border border-[#B91C1C]/50 px-4 py-2 text-xs font-medium text-[#F87171] transition duration-300 hover:border-[#DC2626] hover:bg-[#7F1D1D]/20 hover:text-[#FCA5A5]"
      >
        <XCircle size={15} />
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
