
import React, { useEffect, useState } from 'react'
import { FaCheck, FaTimes, FaEye } from "react-icons/fa";
import ReservationSearch from '../components/ReservationSearch';
import ReservationFilter from '../components/ReservationFilter';
import { toast } from 'sonner';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import { api } from '../../../../../axios/api';
import PageHeader from '../../../components/PageHeader';

const ReservationTable = () => {

  const [data, setData] = useState([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredData = data.filter((reservation) => {
    const matchesStatus =
      statusFilter === 'all' || reservation.status === statusFilter

    const matchesSearch =
      reservation.name?.toLowerCase().includes(search.toLowerCase()) ||
      reservation.phone?.includes(search)

    return matchesStatus && matchesSearch
  })


  const handleStatus = async (reservationId, status) => {
    try {
      await api.put(`/admin/reservation/${reservationId}/status`, { status })
      toast.success('Reservation status updated')
      setStatusOpt(null)
      fetchData()
    } catch (err) {
      toast.error('Unable to update reservation status')
      console.log(err)
    }
  }

  const fetchData = async () => {
    try {
      const res = await api.get('/admin/reservation/')
      setData(res?.data?.reservation || [])
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const getStatusStyle = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500/15 text-green-700 border-green-600/20'
      case 'pending':
        return 'bg-amber-500/15 text-amber-700 border-amber-600/20'
      case 'cancelled':
        return 'bg-red-500/15 text-red-700 border-red-600/20'
      case 'completed':
        return 'bg-blue-500/15 text-blue-700 border-blue-600/20'
      default:
        return 'bg-gray-500/15 text-gray-600 border-gray-500/20'
    }
  }

  return (
    <div className="w-full min-h-screen bg-primary text-brand px-5 md:px-12 py-5 font-body">

      {/* Header */}
      <PageHeader
        title="Reservations"
        desc="Manage and review customer booking requests."
      />

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-brand/20 rounded-xl p-4 my-8">

        <ReservationSearch
          search={search}
          setSearch={setSearch}
        />

        <ReservationFilter
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

      </div>

      {/* Reservation Count */}
      <div className="flex justify-between items-center mb-5">

        <div>
          <h2 className="font-heading text-xl">
            All Reservations
          </h2>
          <p className="text-brand/50 text-sm mt-1">
            {filteredData.length} reservations found
          </p>
        </div>

      </div>

      {/* Table */}
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: '14px',
          backgroundColor: '#FFFFF0',
          overflowX: 'auto',
          boxShadow: 'none',
          border: '1px solid #FFFFF030'
        }}
      >

        <Table sx={{ minWidth: 850 }}>

          <TableHead sx={{ backgroundColor: '#00000008' }}>
            <TableRow>
              {[
                'Guest',
                'Phone',
                'Date',
                'Time',
                'Guests',
                'Status',
                'Actions'
              ].map((heading) => (
                <TableCell
                  key={heading}
                  sx={{
                    fontFamily: 'Outfit',
                    fontWeight: 600,
                    fontSize: '12px',
                    color: '#000',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    whiteSpace: 'nowrap',
                    borderBottom: '1px solid #00000020',
                    py: 2.5
                  }}
                >
                  {heading}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>

            {filteredData.length > 0 ? (

              filteredData.map((reservation) => (

                <TableRow
                  key={reservation._id}
                  hover
                  sx={{
                    '&:last-child td': { borderBottom: 0 },
                    '&:hover': { backgroundColor: '#00000005' }
                  }}
                >

                  <TableCell sx={{ fontFamily: 'Outfit', color: '#000', fontWeight: 500 }}>
                    {reservation.name}
                  </TableCell>

                  <TableCell sx={{ fontFamily: 'Outfit', color: '#555' }}>
                    {reservation.phone}
                  </TableCell>

                  <TableCell sx={{ fontFamily: 'Outfit', color: '#555', whiteSpace: 'nowrap' }}>
                    {new Date(reservation.date).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </TableCell>

                  <TableCell sx={{ fontFamily: 'Outfit', color: '#555', whiteSpace: 'nowrap' }}>
                    {reservation.time}
                  </TableCell>

                  <TableCell sx={{ fontFamily: 'Outfit', color: '#555' }}>
                    {reservation.guest}
                  </TableCell>

                  {/* Status */}
                  <TableCell sx={{ position: 'relative', fontFamily: 'Outfit' }}>

                    <span
                
                      className={`${getStatusStyle(reservation.status)} pointer-none border px-3 py-1 rounded-full text-xs font-medium capitalize whitespace-nowrap`}
                    >
                      {reservation.status}
                    </span>

                    

                  </TableCell>

                  {/* Actions */}
                  <TableCell>

                    <div className="flex items-center gap-2">

                      <button
                        onClick={() => handleStatus(reservation._id, 'confirmed')}
                        disabled={reservation.status === 'confirmed' || reservation.status === 'cancelled'}
                        title="Confirm reservation"
                        className="p-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <FaCheck size={12} />
                      </button>

                      <button
                        onClick={() => handleStatus(reservation._id, 'cancelled')}
                        disabled={reservation.status === 'cancelled'}
                        title="Cancel reservation"
                        className="p-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition disabled:opacity-30 disabled:cursor-not-allowed"
                      >
                        <FaTimes size={12} />
                      </button>

                      <button
                        title="View reservation"
                        className="p-2 rounded-lg bg-primary text-brand hover:bg-primary/80 transition"
                      >
                        <FaEye size={12} />
                      </button>

                    </div>

                  </TableCell>

                </TableRow>

              ))

            ) : (

              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                  sx={{
                    fontFamily: 'Outfit',
                    color: '#777',
                    py: 7
                  }}
                >
                  No reservations found.
                </TableCell>
              </TableRow>

            )}

          </TableBody>

        </Table>

      </TableContainer>

    </div>
  )
}

export default ReservationTable
