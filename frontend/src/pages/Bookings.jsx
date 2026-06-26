import React, { useState, useContext, useMemo } from 'react'
import Searchbar from '../components/Searchbar'
import useProperties from '../hooks/useProperties'
import { PuffLoader } from "react-spinners"
import Item from '../components/Item'
import UserDetailContext from '../context/UserDetailContext'

const Bookings = () => {
  const [filter, setFilter] = useState("")
  const { data, isError, isLoading } = useProperties()
  const { UserDetails: { bookings } } = useContext(UserDetailContext)

  // Booked properties only
  const bookedProperties = data
    ?.filter((property) =>
      bookings?.some((booking) => booking.id === property.id)
    )
    .filter((property) =>
      property.title.toLowerCase().includes(filter.toLowerCase()) ||
      property.city.toLowerCase().includes(filter.toLowerCase()) ||
      property.country.toLowerCase().includes(filter.toLowerCase())
    )

  // Stats (memoized for performance)
  const stats = useMemo(() => {
    const total = bookedProperties?.length || 0
    const cities = new Set(bookedProperties?.map((p) => p.city))
    const countries = new Set(bookedProperties?.map((p) => p.country))
    return {
      total,
      cities: cities.size,
      countries: countries.size,
    }
  }, [bookedProperties])

  if (isError) {
    return (
      <div className="!h-64 flexCenter !text-red-600 font-medium">
        <span>⚠️ Error while fetching bookings. Please try again.</span>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className='h-64 flexCenter'>
        <PuffLoader
          height="80"
          width="80"
          color="#f97316"
          radius={1}
          aria-label='puff-loading'
        />
      </div>
    )
  }

  return (
    <main className='!my-20'>
      <section className='max-padd-container !py-12 bg-gradient-to-b from-white via-orange-50 to-silver-100 rounded-2xl shadow-md'>
        {/* HEADER */}
        <header className="text-center !mb-10">
         <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Your <span className="bg-gradient-to-r from-orange-300 to-silver-100 bg-clip-text text-transparent">Bookings</span>
          </h1>
          <p className="!text-gray-600 !mt-3 max-w-xl !mx-auto">
            Browse through the properties you&apos;ve booked. Use the search bar below to quickly find a specific booking.
          </p>
        </header>

        {/* STATS BAR */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center !mb-10">
          <div className="bg-white shadow rounded-2xl !py-6 !px-4 hover:shadow-lg transition">
            <h3 className="text-3xl font-bold text-orange-300 to-silver-100">{stats.total}</h3>
            <p className="!text-gray-500 text-sm !mt-1">Total Bookings</p>
          </div>
          <div className="bg-white shadow rounded-2xl !py-6 !px-4 hover:shadow-lg transition">
            <h3 className="text-3xl font-bold text-orange-300 to-silver-100">{stats.cities}</h3>
            <p className="!text-gray-500 text-sm !mt-1">Cities Covered</p>
          </div>
        </div>

        {/* SEARCH */}
        <div className="max-w-2xl !mx-2">
          <Searchbar filter={filter} setFilter={setFilter} />
        </div>

        {/* LISTINGS */}
        <div className='!mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'>
          {bookedProperties?.length > 0 ? (
            bookedProperties.map((property) => (
              <div
                key={property.id ?? property.title}
                className="transition transform hover:scale-105 hover:shadow-2xl duration-300"
              >
                <Item property={property} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center !py-20">
              <h2 className="text-xl font-semibold !text-gray-700">
                No bookings found
              </h2>
              <p className="!text-gray-500 !mt-2">
                Looks like you haven&apos;t booked any properties yet.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default Bookings