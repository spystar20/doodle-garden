
import React from 'react'
import { FaSearch } from 'react-icons/fa'

const ReservationSearch = ({ search, setSearch }) => {
  return (
    <div className="flex items-center gap-3 border border-brand/20 rounded-xl px-4 py-3 w-full max-w-md focus-within:border-brand/50 transition-colors">
      <FaSearch className="text-brand/50 text-sm shrink-0" />

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search guest name or phone..."
        className="w-full outline-none bg-transparent text-brand placeholder:text-brand/40 text-sm font-body"
      />
    </div>
  )
}

export default ReservationSearch
