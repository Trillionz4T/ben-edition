import React, { useState, useMemo } from 'react'
import useProperties from '../hooks/useProperties'
import { PuffLoader } from "react-spinners"
import PropertyFilters from '../components/PropertyFilters'
import ExpandablePropertyCard from '../components/ExpandablePropertyCard'
import Item from '../components/Item'
import { Switch } from '@mantine/core'
import { MdViewList, MdViewModule } from 'react-icons/md'

const Listing = () => {
  // Filter states
  const [searchFilter, setSearchFilter] = useState("")
  const [propertyTypeFilter, setPropertyTypeFilter] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 100000000])
  const [bedroomFilter, setBedroomFilter] = useState("all")
  const [cityFilter, setCityFilter] = useState("all")
  
  // View toggle states
  const [expandableView, setExpandableView] = useState(false)
  
  const { data, isError, isLoading } = useProperties()

  // Get available cities from properties data
  const availableCities = useMemo(() => {
    if (!data) return [];
    const cities = [...new Set(data.map(property => property.city).filter(Boolean))];
    return cities.sort();
  }, [data]);

  // Filter properties based on all criteria
  const filteredProperties = useMemo(() => {
    if (!data) return [];

    return data.filter((property) => {
      // Text search filter
      const matchesSearch = 
        property.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
        property.city.toLowerCase().includes(searchFilter.toLowerCase()) ||
        property.country.toLowerCase().includes(searchFilter.toLowerCase()) ||
        property.address.toLowerCase().includes(searchFilter.toLowerCase());

      // Property type filter
      const matchesType = propertyTypeFilter === 'all' || 
        property.propertyType === propertyTypeFilter;

      // Price range filter
      const matchesPrice = property.price >= priceRange[0] && 
        property.price <= priceRange[1];

      // Bedroom filter
      const matchesBedrooms = bedroomFilter === 'all' || 
        (bedroomFilter === '5+' ? property.facilities?.bedrooms >= 5 : 
         property.facilities?.bedrooms === parseInt(bedroomFilter));

      // City filter
      const matchesCity = cityFilter === 'all' || 
        property.city === cityFilter;

      return matchesSearch && matchesType && matchesPrice && 
             matchesBedrooms && matchesCity;
    });
  }, [data, searchFilter, propertyTypeFilter, priceRange, bedroomFilter, cityFilter]);

  const handleClearFilters = () => {
    setSearchFilter("");
    setPropertyTypeFilter("all");
    setPriceRange([0, 100000000]);
    setBedroomFilter("all");
    setCityFilter("all");
  };

  if (isError) {
    return (
      <div className="h-64 flexCenter">
        <span className="!text-red-600 font-semibold">Error while fetching properties</span>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className='h-64 flexCenter'>
        <PuffLoader
          height="80"
          width="80"
          color="#555"
          radius={1}
          aria-label='puff-loading'
        />
      </div>
    )
  }

  return (
    <main className='!my-24'>
      <div className='max-padd-container !py-10 bg-gradient-to-r from-orange-100 via-white to-white'>
        <div>
          {/* Page Header - Mobile Responsive */}
          <div className="!mb-8 flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold !text-gray-900 !mb-2">
                Property Listings
              </h1>
              <p className="!text-gray-600 text-sm sm:text-base">
                Find your perfect property from our collection
              </p>
            </div>

            {/* View Toggle - Mobile Responsive */}
            <div className="flex items-center gap-3 self-end sm:self-auto">
              <div className="flex items-center gap-2">
                <MdViewModule className={`text-lg ${!expandableView ? '!text-amber-400' : 'text-gray-400'}`} />
                <Switch
                  checked={expandableView}
                  onChange={(event) => setExpandableView(event.currentTarget.checked)}
                  color="yellow"
                  size="md"
                />
                <MdViewList className={`text-lg ${expandableView ? '!text-amber-400' : '!text-gray-400'}`} />
              </div>
              <span className="text-sm !text-gray-600 hidden sm:block">
                {expandableView ? 'List View' : 'Grid View'}
              </span>
            </div>
          </div>

          {/* Filters Component */}
          <PropertyFilters
            searchFilter={searchFilter}
            setSearchFilter={setSearchFilter}
            propertyTypeFilter={propertyTypeFilter}
            setPropertyTypeFilter={setPropertyTypeFilter}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            bedroomFilter={bedroomFilter}
            setBedroomFilter={setBedroomFilter}
            cityFilter={cityFilter}
            setCityFilter={setCityFilter}
            onClearFilters={handleClearFilters}
            availableCities={availableCities}
          />

          {/* Results Summary - Mobile Responsive */}
          <div className="!mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4">
            <p className="!text-gray-600 text-sm sm:text-base">
              Showing <span className="font-semibold">{filteredProperties.length}</span> of{' '}
              <span className="font-semibold">{data?.length || 0}</span> properties
              {propertyTypeFilter !== 'all' && (
                <span> in <span className="font-semibold capitalize">{propertyTypeFilter}</span></span>
              )}
            </p>

            {/* Quick Stats - Mobile Responsive */}
            {filteredProperties.length > 0 && (
              <div className="flex gap-2 sm:gap-4 text-xs sm:text-sm !text-gray-600">
                <span>
                  Avg: KSh {(filteredProperties.reduce((sum, p) => sum + p.price, 0) / filteredProperties.length / 1000000).toFixed(1)}M
                </span>
                <span>•</span>
                <span>
                  {Math.round(filteredProperties.reduce((sum, p) => sum + (p.facilities?.bedrooms || 0), 0) / filteredProperties.length)} avg beds
                </span>
              </div>
            )}
          </div>

          {/* Properties Display */}
          {filteredProperties.length === 0 ? (
            <div className="text-center !py-12">
              <div className="!mb-4">
                <div className="text-4xl sm:text-6xl !mb-4">🏠</div>
                <h3 className="text-lg sm:text-xl font-semibold !text-gray-900 !mb-2">
                  No properties found
                </h3>
                <p className="!text-gray-600 !mb-4 text-sm sm:text-base">
                  Try adjusting your search criteria or clearing filters
                </p>
                <button
                  onClick={handleClearFilters}
                  className="!px-4 !py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm sm:text-base"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          ) : (
            <>
              {expandableView ? (
                // List View with Expandable Cards
                <div className="!space-y-4">
                  {filteredProperties.map((property) => (
                    <ExpandablePropertyCard 
                      key={property.id ?? property.title} 
                      property={property} 
                    />
                  ))}
                </div>
              ) : (
                // Grid View with Better Mobile Responsive Grid (2 columns on mobile)
                <div className='grid gap-3 sm:gap-4 lg:gap-6 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                  {filteredProperties.map((property) => (
                    <Item key={property.id ?? property.title} property={property} />
                  ))}
                </div>
              )}
            </>
          )}

          {/* Load More Button (if you implement pagination later) - Mobile Responsive */}
          {filteredProperties.length >= 9 && (
            <div className="text-center !mt-8">
              <button className="!px-4 sm:!px-6 !py-2 sm:!py-3 bg-blue-500 !text-white rounded-lg hover:bg-blue-600 transition-colors text-sm sm:text-base">
                Load More Properties
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

export default Listing