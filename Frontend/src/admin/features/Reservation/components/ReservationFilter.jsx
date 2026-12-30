
import React from 'react'
import { FormControl, Select, MenuItem } from '@mui/material'

const ReservationFilter = ({ statusFilter, setStatusFilter }) => {
  return (
    <FormControl size="small" sx={{ minWidth: 150 }}>

      <Select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        sx={{
          borderRadius: '12px',
          backgroundColor: 'transparent',
          color: '#FFFFF0',
          fontFamily: 'Outfit',
          fontSize: '14px',

          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255,255,240,0.2)'
          },

          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255,255,240,0.5)'
          },

          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#FFFFF0'
          },

          '& .MuiSvgIcon-root': {
            color: '#FFFFF0'
          }
        }}

        MenuProps={{
          PaperProps: {
            sx: {
              backgroundColor: '#FFFFF0',
              color: '#000',
              borderRadius: '12px',
              fontFamily: 'Outfit',
              mt: 1,
              boxShadow: '0 8px 25px rgba(0,0,0,0.2)',

              '& .MuiMenuItem-root': {
                fontSize: '14px',
                fontFamily: 'Outfit',
                '&:hover': {
                  backgroundColor: 'rgba(0,0,0,0.06)'
                },
                '&.Mui-selected': {
                  backgroundColor: 'rgba(0,0,0,0.1)'
                }
              }
            }
          }
        }}
      >
        <MenuItem value="all">All Reservations</MenuItem>
        <MenuItem value="pending">Pending</MenuItem>
        <MenuItem value="confirmed">Confirmed</MenuItem>
        <MenuItem value="cancelled">Cancelled</MenuItem>
      </Select>

    </FormControl>
  )
}

export default ReservationFilter
