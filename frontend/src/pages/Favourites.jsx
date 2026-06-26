import React, { useState, useMemo, useContext } from 'react'
import Searchbar from '../components/Searchbar'
import useProperties from '../hooks/useProperties'
import { PuffLoader } from "react-spinners"
import Item from '../components/Item'
import UserDetailContext from '../context/UserDetailContext'

const Favourites = () => {
  const [filter, setFilter] = useState("")
  const [sortBy, setSortBy] = useState("recent") // recent | price-asc | price-desc | city
  const { data, isError, isLoading } = useProperties()
  const { UserDetails: { favourites } } = useContext(UserDetailContext)

  // Filter + sort favourites
  const filteredFavourites = useMemo(() => {
    if (!data) return []
    let favs = data.filter((p) => favourites.includes(p.id))

    favs = favs.filter((p) =>
      [p.title, p.city, p.country]
        .some(field => field?.toLowerCase().includes(filter.toLowerCase()))
    )

    switch (sortBy) {
      case "price-asc":
        return favs.sort((a, b) => a.price - b.price)
      case "price-desc":
        return favs.sort((a, b) => b.price - a.price)
      case "city":
        return favs.sort((a, b) => a.city.localeCompare(b.city))
      default: // recent
        return favs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    }
  }, [data, favourites, filter, sortBy])

  if (isError) {
    return (
      <div className="h-64 flexCenter text-red-600 font-semibold">
        ⚠️ Error fetching data
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className='h-64 flexCenter'>
        <PuffLoader color="#555" size={60} />
      </div>
    )
  }

  return (
    <main className='!my-24'>

      <header className="text-center !mb-10">
  <h1 className="!mb-8 text-4xl font-extrabold text-gray-900 tracking-tight">
    Your <span className="bg-gradient-to-r from-orange-300 to-silver-100 bg-clip-text text-transparent">
      Favourites
    </span>
  </h1>
  <p className="!text-gray-600 !mt-3 max-w-2xl !mx-auto">
    All the properties you&apos;ve saved in one place. 
    Use the search and sorting options below to explore and manage your dream listings.
  </p>
</header>

      <div className='max-padd-container !py-10 bg-gradient-to-br from-orange-100 via-white to-gray-100 rounded-2xl shadow-lg'>
        {/* Header with Search + Sort */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <Searchbar filter={filter} setFilter={setFilter} />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="!px-4 !py-2 rounded-lg border border-gray-300 !text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="recent">Sort by: Recent</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="city">Sort by City</option>
          </select>
        </div>

        {/* Properties grid */}
        {filteredFavourites.length > 0 ? (
          <div className='grid gap-6 grid-cols-1 md:grid-cols-2 xl:grid-cols-3 !mt-10'>
            {filteredFavourites.map((property) => (
              <Item key={property.id ?? property.title} property={property} />
            ))}
          </div>
        ) : (
          <div className="!h-64 flexCenter flex-col !text-gray-500">
            <span className="text-xl font-semibold">No favourites yet 💔</span>
            <p className="!mt-2 text-sm !text-slate-900">Start exploring and add properties you love!</p>
          </div>
        )}
      </div>
    </main>
  )
}

export default Favourites
