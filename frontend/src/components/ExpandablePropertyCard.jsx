import React, { useEffect, useRef, useState, useContext } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MdOutlineBed, MdOutlineGarage, MdOutlineBathtub, MdClose, MdVisibility, MdFavorite, MdLocationOn } from 'react-icons/md';
import { CgRuler } from 'react-icons/cg';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@mantine/core';
import HeartBtn from './HeartBtn';
import AdminPropertyManager from './AdminPropertyManager';
import useAdminCheck from '../hooks/useAdminCheck';
import UserDetailContext from '../context/UserDetailContext';

const useOutsideClick = (ref, callback) => {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      callback(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, callback]);
};

const ExpandablePropertyCard = ({ property }) => {
  const [active, setActive] = useState(null);
  const ref = useRef(null);
  const navigate = useNavigate();
  const { isAdmin } = useAdminCheck();
  const { UserDetails } = useContext(UserDetailContext) || {};

  const images = property.images || (property.image ? [property.image] : []);
  const mainImage = images[0] || property.image;

  // Format price in KSh
  const formatPrice = (price) => {
    if (price >= 1000000) {
      return `KSh ${(price / 1000000).toFixed(1)}M`;
    } else if (price >= 1000) {
      return `KSh ${(price / 1000).toFixed(0)}K`;
    } else {
      return `KSh ${price.toLocaleString()}`;
    }
  };

  // Property type colors
  const getPropertyTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'for sale': return 'blue';
      case 'for rent': return 'green';
      case 'off-plan': return 'orange';
      default: return 'gray';
    }
  };

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setActive(null);
      }
    }

    if (active) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm h-full w-full z-50"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active ? (
          <div className="fixed inset-0 grid place-items-center z-[100] !p-4">
            <motion.button
              key={`button-${property.id}`}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.05 } }}
              className="flex absolute top-4 right-4 lg:top-6 lg:right-6 items-center justify-center bg-white hover:bg-gray-100 rounded-full h-10 w-10 shadow-lg z-10"
              onClick={() => setActive(null)}
            >
              <MdClose className="h-6 w-6 text-black" />
            </motion.button>

            <motion.div
              layoutId={`card-${property.id}`}
              ref={ref}
              className="w-full max-w-4xl h-full md:h-fit md:max-h-[90vh] flex flex-col bg-white rounded-3xl overflow-hidden shadow-2xl"
            >
              <motion.div layoutId={`image-${property.id}`} className="relative">
                <img
                  src={mainImage}
                  alt={property.title}
                  className="w-full h-64 md:h-80 object-cover"
                />
                
                {/* Property Type Badge */}
                {property.propertyType && (
                  <Badge 
                    className="absolute top-4 left-4 capitalize" 
                    variant="filled" 
                    color={getPropertyTypeColor(property.propertyType)}
                    size="lg"
                  >
                    {property.propertyType}
                  </Badge>
                )}

                {/* Images Count */}
                {images.length > 1 && (
                  <Badge 
                    className="absolute bottom-4 left-4" 
                    variant="filled" 
                    color="dark"
                  >
                    {images.length} photos
                  </Badge>
                )}
              </motion.div>

              <div className="!p-6 flex-1 overflow-y-auto">
                <div className="flex justify-between items-start !mb-4">
                  <div className="flex-1">
                    <motion.h3
                      layoutId={`title-${property.id}`}
                      className="text-2xl font-bold !text-gray-900 !mb-2"
                    >
                      {property.title}
                    </motion.h3>
                    
                    <div className="flex items-center !text-gray-600 mb-2">
                      <MdLocationOn className="!mr-1" />
                      <span>{property.address}, {property.city}, {property.country}</span>
                    </div>

                    <motion.p
                      layoutId={`price-${property.id}`}
                      className="text-3xl font-bold !text-green-600 !mb-4"
                    >
                      {formatPrice(property.price)}
                    </motion.p>
                  </div>

                  <div className="flex gap-2 !ml-4">
                    <motion.button
                      layoutId={`view-button-${property.id}`}
                      onClick={() => {
                        setActive(null);
                        navigate(`/listing/${property.id}`);
                      }}
                      className="!px-6 !py-3 text-sm rounded-full font-bold bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2 transition-colors"
                    >
                      <MdVisibility size={18} />
                      View Details
                    </motion.button>
                  </div>
                </div>

                {/* Facilities */}
                <div className="flex gap-6 !mb-6 !p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <MdOutlineBed className="!text-gray-600" />
                    <span className="font-medium">{property.facilities?.bedrooms || 0} Beds</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MdOutlineBathtub className="!text-gray-600" />
                    <span className="font-medium">{property.facilities?.bathrooms || 0} Baths</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MdOutlineGarage className="!text-gray-600" />
                    <span className="font-medium">{property.facilities?.parkings || 0} Parking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CgRuler className="!text-gray-600" />
                    <span className="font-medium">sqm</span>
                  </div>
                </div>

                {/* Description */}
                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="!text-gray-700 leading-relaxed"
                >
                  <h4 className="font-semibold text-lg !mb-3">Description</h4>
                  <p className="!mb-4 !text-gray-700">{property.description}</p>

                  {/* Additional Images Preview */}
                  {images.length > 1 && (
                    <div>
                      <h4 className="font-semibold text-lg !mb-3">Gallery Preview</h4>
                      <div className="grid grid-cols-3 gap-2 !mb-4">
                        {images.slice(1, 4).map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Property view ${index + 2}`}
                            className="w-full h-20 object-cover rounded-lg"
                          />
                        ))}
                      </div>
                      {images.length > 4 && (
                        <p className="text-sm !text-gray-500">
                          +{images.length - 4} more photos available in full view
                        </p>
                      )}
                    </div>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Card in collapsed state */}
      <motion.div
        layoutId={`card-${property.id}`}
        onClick={() => setActive(property)}
        className="rounded-lg overflow-hidden bg-white ring-1 ring-slate-900/5 cursor-pointer hover:shadow-lg transition-all duration-300 group relative"
      >
        {/* Admin Controls */}
        {isAdmin() && UserDetails?.token && (
          <AdminPropertyManager 
            property={property} 
            token={UserDetails.token}
          />
        )}

        <div className="flex flex-col md:flex-row">
          <motion.div layoutId={`image-${property.id}`} className="relative md:w-48 md:h-36">
            <img 
              src={mainImage} 
              alt={property.title} 
              className="h-48 md:h-36 w-full md:w-48 object-cover group-hover:scale-105 transition-transform duration-300" 
            />
            
            {/* Heart Button */}
            <div className="absolute top-3 right-3" onClick={(e) => e.stopPropagation()}>
              <HeartBtn id={property.id} />
            </div>

            {/* Property Type Badge */}
            {property.propertyType && (
              <div className='absolute top-3 left-3'>
                <Badge 
                  variant="filled" 
                  color={getPropertyTypeColor(property.propertyType)}
                  className="capitalize"
                  size="sm"
                >
                  {property.propertyType}
                </Badge>
              </div>
            )}

            {/* Images Count */}
            {images.length > 1 && (
              <div className='absolute bottom-2 left-2 bg-black/70 text-white text-xs !px-2 !py-1 rounded-full backdrop-blur-sm'>
                +{images.length} photos
              </div>
            )}
          </motion.div>

          <div className="!p-4 flex-1">
            <div className="flex justify-between items-start !mb-2">
              <motion.h3
                layoutId={`title-${property.id}`}
                className="font-semibold text-lg !text-gray-900 line-clamp-1"
              >
                {property.title}
              </motion.h3>
              <motion.span
                layoutId={`price-${property.id}`}
                className="text-lg font-bold !text-green-600"
              >
                {formatPrice(property.price)}
              </motion.span>
            </div>

            <p className="!text-gray-600 text-sm !mb-3 line-clamp-2">
              {property.description}
            </p>

            <div className="flex items-center !text-gray-500 text-sm !mb-3">
              <MdLocationOn className="!mr-1" size={16} />
              <span>{property.city}, {property.country}</span>
            </div>

            <div className="flex gap-4 text-sm !text-gray-600">
              <span>{property.facilities?.bedrooms || 0} beds</span>
              <span>{property.facilities?.bathrooms || 0} baths</span>
              <span>{property.facilities?.parkings || 0} parking</span>
            </div>

            <motion.button
              layoutId={`view-button-${property.id}`}
              className="!mt-3 !px-4 !py-2 text-sm rounded-full font-medium bg-gray-100 hover:bg-amber-300 hover:text-white !text-gray-700 transition-colors"
            >
              Quick Preview
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default ExpandablePropertyCard;