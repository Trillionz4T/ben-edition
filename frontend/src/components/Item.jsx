import React, { useContext } from 'react'
import { MdOutlineBed, MdOutlineGarage, MdOutlineBathtub } from 'react-icons/md'
import { CgRuler } from 'react-icons/cg'
import { useNavigate } from 'react-router-dom'
import HeartBtn from './HeartBtn'
import AdminPropertyManager from './AdminPropertyManager'
import useAdminCheck from '../hooks/useAdminCheck'
import UserDetailContext from '../context/UserDetailContext'
import { Badge } from '@mantine/core'

const Item = ({ property }) => {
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
    
    return (
        <div className='rounded-lg overflow-hidden bg-white ring-1 ring-slate-900/5 cursor-pointer hover:shadow-lg transition-all duration-300 group relative'>
            {/* Admin Controls - Only show for admins */}
            {isAdmin() && UserDetails?.token && (
                <AdminPropertyManager 
                    property={property} 
                    token={UserDetails.token}
                />
            )}
            
            {/* Main content */}
            <div onClick={() => navigate(`/listing/${property.id}`)}>
                {/* IMAGE */}
                <div className='relative'>
                    <img 
                        src={mainImage} 
                        alt={property.title} 
                        className='h-[10rem] sm:h-[12rem] lg:h-[13rem] w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300' 
                    />
                    
                    {/* Heart Button - Mobile Responsive */}
                    <div className='absolute top-2 sm:top-4 right-2 sm:right-5'>
                        <div className="scale-75 sm:scale-100">
                            <HeartBtn id={property.id} />
                        </div>
                    </div>

                    {/* Property Type Badge - Mobile Responsive */}
                    {property.propertyType && (
                        <div className='absolute top-2 sm:top-4 left-2 sm:left-4'>
                            <Badge 
                                variant="filled" 
                                color={getPropertyTypeColor(property.propertyType)}
                                className="capitalize text-xs sm:text-sm"
                                size={window.innerWidth < 640 ? "sm" : "md"}
                            >
                                {property.propertyType}
                            </Badge>
                        </div>
                    )}
                    
                    {/* Multiple Images Indicator - Mobile Responsive */}
                    {images.length > 1 && (
                        <div className='absolute bottom-2 sm:bottom-3 left-2 sm:left-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm'>
                            +{images.length} photos
                        </div>
                    )}
                    
                    {/* Small Image Preview Strip - Hidden on small mobile, shown on larger screens */}
                    {images.length > 1 && (
                        <div className='absolute bottom-2 right-2 hidden sm:flex gap-1'>
                            {images.slice(1, 4).map((img, index) => (
                                <div key={index} className='w-5 h-5 sm:w-6 sm:h-6 rounded-sm overflow-hidden opacity-80'>
                                    <img src={img} alt={`Preview ${index + 2}`} className='w-full h-full object-cover' />
                                </div>
                            ))}
                            {images.length > 4 && (
                                <div className='w-5 h-5 sm:w-6 sm:h-6 bg-black/60 rounded-sm flexCenter text-white text-xs font-medium'>
                                    +{images.length - 4}
                                </div>
                            )}
                        </div>
                    )}
                </div>
                
                {/* DETAILS - Mobile Responsive */}
                <div className='!m-2 sm:!m-3'>
                    <div className='flexBetween'>
                        <h5 className='text-sm sm:text-base font-bold !my-1 text-secondary truncate flex-1 pr-2'>
                            {property.city}
                        </h5>
                        <h4 className='text-sm sm:text-base lg:text-lg font-bold text-green-600 flex-shrink-0'>
                            {formatPrice(property.price)}
                        </h4>
                    </div>
                    
                    <h4 className='text-base sm:text-lg font-medium line-clamp-1 !mb-2'>
                        {property.title}
                    </h4>
                    
                    {/* Facilities - Mobile Responsive */}
                    <div className='flex !gap-x-1 sm:!gap-x-2 !py-2 text-xs sm:text-sm'>
                        <div className='flexCenter !gap-x-1 border-r border-slate-900/50 !pr-2 sm:!pr-3 font-[500]'>
                            <MdOutlineBed className="text-sm sm:text-base" /> 
                            <span>{property.facilities?.bedrooms || 0}</span>
                        </div>
                        <div className='flexCenter !gap-x-1 border-r border-slate-900/50 !pr-2 sm:!pr-3 font-[500]'>
                            <MdOutlineBathtub className="text-sm sm:text-base" /> 
                            <span>{property.facilities?.bathrooms || 0}</span>
                        </div>
                        <div className='flexCenter !gap-x-1 border-r border-slate-900/50 !pr-2 sm:!pr-3 font-[500]'>
                            <MdOutlineGarage className="text-sm sm:text-base" /> 
                            <span>{property.facilities?.parkings || 0}</span>
                        </div>
                        <div className='flexCenter !gap-x-1 font-[500]'>
                            <CgRuler className="text-sm sm:text-base" /> 
                            <span className="hidden sm:inline">400</span>
                            <span className="sm:hidden">400</span>
                        </div>
                    </div>
                    
                    {/* Description - Mobile Responsive */}
                    <p className='!pt-1 sm:!pt-2 !mb-2 sm:!mb-4 !line-clamp-2 !text-slate-950 text-xs sm:text-sm'>
                        {property.description}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Item