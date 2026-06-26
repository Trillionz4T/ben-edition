import React, { useState } from 'react';
import { TextInput, Select, RangeSlider, Button, Card, Group, Badge } from '@mantine/core';
import { MdSearch, MdFilterList, MdClear } from 'react-icons/md';

const PropertyFilters = ({ 
  searchFilter, 
  setSearchFilter, 
  propertyTypeFilter, 
  setPropertyTypeFilter,
  priceRange,
  setPriceRange,
  bedroomFilter,
  setBedroomFilter,
  cityFilter,
  setCityFilter,
  onClearFilters,
  availableCities = []
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Property type options with counts
  const propertyTypes = [
    { value: 'all', label: 'All Properties' },
    { value: 'for sale', label: 'For Sale' },
    { value: 'for rent', label: 'For Rent' },
    { value: 'off-plan', label: 'Off-Plan' },
  ];

  const bedroomOptions = [
    { value: 'all', label: 'Any Bedrooms' },
    { value: '1', label: '1 Bedroom' },
    { value: '2', label: '2 Bedrooms' },
    { value: '3', label: '3 Bedrooms' },
    { value: '4', label: '4 Bedrooms' },
    { value: '5+', label: '5+ Bedrooms' },
  ];

  // Price range marks for the slider
  const priceMarks = [
    { value: 0, label: '0' },
    { value: 1000000, label: '1M' },
    { value: 5000000, label: '5M' },
    { value: 10000000, label: '10M' },
    { value: 50000000, label: '50M' },
    { value: 100000000, label: '100M+' }
  ];

  const formatPrice = (price) => {
    if (price >= 1000000) {
      return `KSh ${(price / 1000000).toFixed(0)}M`;
    } else if (price >= 1000) {
      return `KSh ${(price / 1000).toFixed(0)}K`;
    } else {
      return `KSh ${price.toLocaleString()}`;
    }
  };

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder className="!mb-6">
      <div className="!space-y-4">
        {/* Main Search and Property Type Row */}
        <div className="flex flex-col md:flex-row gap-4">
          <TextInput
            placeholder="Search by title, city, or location..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            leftSection={<MdSearch size={16} />}
            className="flex-1"
          />
          
          <div className="flex gap-2">
            {propertyTypes.map((type) => (
              <Button
                key={type.value}
                variant={propertyTypeFilter === type.value ? 'filled' : 'outline'}
                onClick={() => setPropertyTypeFilter(type.value)}
                size="sm"
                className={propertyTypeFilter === type.value ? 'bg-amber-400' : ''}
              >
                {type.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Advanced Filters Toggle */}
        <div className="flex justify-between items-center">
          <Button
            variant="subtle"
            leftSection={<MdFilterList size={16} />}
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            Advanced Filters
          </Button>
          
          <Button
            variant="subtle"
            leftSection={<MdClear size={16} />}
            onClick={onClearFilters}
            color="red"
          >
            Clear All
          </Button>
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="border-t !pt-4 !mt-4 !space-y-4">
            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium !mb-2">
                Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
              </label>
              <RangeSlider
                min={0}
                max={100000000}
                step={100000}
                value={priceRange}
                onChange={setPriceRange}
                marks={priceMarks}
                mb="md"
                color="blue"
              />
            </div>

            {/* Bedrooms and City */}
            <div className="flex flex-col !md:flex-row gap-4">
              <Select
                label="Bedrooms"
                value={bedroomFilter}
                onChange={setBedroomFilter}
                data={bedroomOptions}
                className="flex-1"
              />
              
              <Select
                label="City"
                value={cityFilter}
                onChange={setCityFilter}
                data={[
                  { value: 'all', label: 'All Cities' },
                  ...availableCities.map(city => ({ 
                    value: city, 
                    label: city 
                  }))
                ]}
                className="flex-1"
                searchable
              />
            </div>
          </div>
        )}

        {/* Active Filters Display */}
        {(propertyTypeFilter !== 'all' || searchFilter || bedroomFilter !== 'all' || cityFilter !== 'all' || priceRange[0] > 0 || priceRange[1] < 1000000000) && (
          <div className="flex flex-wrap gap-2 !pt-2 border-t">
            <span className="text-sm font-medium">Active Filters:</span>
            
            {propertyTypeFilter !== 'all' && (
              <Badge variant="filled" color="blue">
                {propertyTypes.find(t => t.value === propertyTypeFilter)?.label}
              </Badge>
            )}
            
            {searchFilter && (
              <Badge variant="filled" color="green">
                Search: "{searchFilter}"
              </Badge>
            )}
            
            {bedroomFilter !== 'all' && (
              <Badge variant="filled" color="orange">
                {bedroomOptions.find(b => b.value === bedroomFilter)?.label}
              </Badge>
            )}
            
            {cityFilter !== 'all' && (
              <Badge variant="filled" color="purple">
                City: {cityFilter}
              </Badge>
            )}
            
            {(priceRange[0] > 0 || priceRange[1] < 1000000000) && (
              <Badge variant="filled" color="red">
                {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
              </Badge>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};

export default PropertyFilters;