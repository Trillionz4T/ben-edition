import React, { useState, useContext } from 'react'
import { Modal, Button } from '@mantine/core'
import { DatePicker } from '@mantine/dates' // v6
// import { DatePickerInput } from '@mantine/dates' // v7
import { bookVisit } from '../utils/api'
import UserDetailContext from '../context/UserDetailContext'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import dayjs from 'dayjs'

const BookingModal = ({ opened, setOpened, email, propertyId }) => {
  const [value, setValue] = useState(null)
  const { UserDetails, setUserDetails } = useContext(UserDetailContext)
  const token = UserDetails?.token

  // ✅ Check if property is already booked
  const isAlreadyBooked = UserDetails?.bookings?.some(booking => booking.id === propertyId)

  const handleBookingSuccess = (action) => {
    if (action === 'booked') {
      toast.success("Visit Booked Successfully", {
        position: "bottom-right"
      })
      setUserDetails((prev) => ({
         ...prev, 
         bookings: [
            ...prev.bookings,
            {
               id: propertyId,
               date: dayjs(value).format("DD-MM-YYYY")
            }
        ]
     }))
    } else if (action === 'canceled') {
      toast.success("Booking Canceled Successfully", {
        position: "bottom-right"
      })
      setUserDetails((prev) => ({
         ...prev, 
         bookings: prev.bookings.filter(booking => booking.id !== propertyId)
     }))
    }
  }

  const { mutate, isLoading } = useMutation({
    mutationFn: () => bookVisit(value, propertyId, email, token),
    onSuccess: (data) => {
      // ✅ Use the action returned from backend
      handleBookingSuccess(data?.action || 'booked')
    },
    onError: (error) => {
      console.error("Booking error:", error)
      toast.error(error?.response?.data?.message || "Something went wrong")
    },
    onSettled: () => setOpened(false)
  })

  return (
    <Modal
      opened={opened}
      onClose={() => setOpened(false)}
      title={isAlreadyBooked ? "Cancel your visit" : "Select your date of visit"}
      centered
    >
      <div className="flexCenter flex-col gap-4">
        {!isAlreadyBooked && (
          <DatePicker
            value={value}
            onChange={setValue}
            minDate={new Date()}
          />
        )}
        {isAlreadyBooked && (
          <p className="text-center !text-slate-950">
            You have already booked a visit for this property. Click below to cancel.
          </p>
        )}
        <Button
          disabled={(!value && !isAlreadyBooked) || isLoading}
          onClick={() => mutate()}
          color={isAlreadyBooked ? "red" : "blue"}
        >
         {isAlreadyBooked ? "Cancel Visit" : "Book Visit"}
        </Button>
      </div>
    </Modal>
  )
}

export default BookingModal