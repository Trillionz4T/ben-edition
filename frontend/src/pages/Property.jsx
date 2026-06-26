import React, { useContext, useState } from 'react';
import { useLocation } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { getProperty } from "../utils/api";
import { FaLocationDot, FaStar, } from 'react-icons/fa6';
import { MdOutlineGarage, MdOutlineBed, MdOutlineBathtub } from 'react-icons/md';
import { CgRuler } from 'react-icons/cg';
import { PuffLoader } from "react-spinners";
import Map from "../components/Map";
import useAuthCheck from '../hooks/useAuthCheck';
import { useAuth0 } from '@auth0/auth0-react';
import BookingModal from '../components/BookingModal';
import UserDetailContext from '../context/UserDetailContext';
import { Button, Badge } from '@mantine/core';
import { toast } from 'react-toastify';
import HeartBtn from '../components/HeartBtn';
import ImageCarousel from '../components/ImageCarousel';
import { removeBooking } from '../utils/api';

const Property = () => {
  const [modalOpened, setModalOpened] = useState(false);
  const [carouselOpened, setCarouselOpened] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const { validateLogin } = useAuthCheck();
  const { pathname } = useLocation();
  const id = pathname.split("/").slice(-1)[0];
  const { user } = useAuth0();

  // Fetch property data
  const { data, isError, isLoading } = useQuery({
    queryKey: ["property", id],
    queryFn: () => getProperty(id),
    enabled: !!id,
  });

  // Safely get userDetails
  const { userDetails = {}, setUserDetails } = useContext(UserDetailContext) || {};
  const { token, bookedVisits = [] } = userDetails;

  // Cancel booking mutation
  const { mutate: cancelBooking, isLoading: cancelling } = useMutation({
    mutationFn: () => removeBooking(id, user?.email, token),
    onSuccess: () => {
      if (setUserDetails) {
        setUserDetails((prev) => ({
          ...prev,
          bookedVisits: prev?.bookedVisits?.filter((booking) => booking.id !== id) || []
        }));
      }
      toast.success("Visit Cancelled Successfully", { position: "bottom-right" });
    }
  });

  const openCarousel = (index = 0) => {
    setSelectedImageIndex(index);
    setCarouselOpened(true);
  };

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
      case 'for sale': return 'yellow';
      case 'for rent': return 'green';
      case 'off-plan': return 'orange';
      default: return 'gray';
    }
  };

  if (isLoading) {
    return (
      <div className='h-64 flexCenter'>
        <PuffLoader size={80} color="#555" aria-label='puff-loading' />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className='h-64 flexCenter'>
        <span className='text-red-600 font-semibold'>
          Error while fetching property details
        </span>
      </div>
    );
  }

  const hasBooked = bookedVisits.some((booking) => booking.id === id);
  
  // Handle both single image (legacy) and multiple images
  const images = data?.images || (data?.image ? [data.image] : []);
  const mainImage = images[0] || data?.image;

  return (
    <section className='max-padd-container !my-16 sm:!my-24 lg:!my-[99px]'>
      {/* IMAGES SECTION - Mobile Responsive */}
      <div className='!pb-2 relative'>
        {/* Main Image */}
        <div className='relative'>
          <img
            src={mainImage}
            alt={data?.title}
            className='rounded-tr-3xl rounded-tl-3xl h-[250px] sm:h-[350px] lg:h-[400px] xl:max-h-[27rem] w-full object-cover aspect-auto cursor-pointer hover:brightness-95 transition-all'
            onClick={() => openCarousel(0)}
          />
          
          {/* Heart Button - Mobile Responsive */}
          <div className='absolute top-4 sm:top-6 lg:top-8 right-4 sm:right-6 lg:right-8'>
            <div className="scale-90 sm:scale-100">
              <HeartBtn id={id} />
            </div>
          </div>

          {/* Property Type Badge - Mobile Responsive */}
          {data?.propertyType && (
            <div className='absolute top-4 sm:top-6 lg:top-8 left-4 sm:left-6 lg:left-8'>
              <Badge 
                variant="filled" 
                color={getPropertyTypeColor(data.propertyType)}
                className="capitalize"
                size={window.innerWidth < 640 ? "md" : "lg"}
                style={{
                  fontSize: window.innerWidth < 640 ? '0.75rem' : '0.875rem',
                  padding: window.innerWidth < 640 ? '0.25rem 0.5rem' : '0.5rem 0.75rem'
                }}
              >
                {data.propertyType}
              </Badge>
            </div>
          )}
          
          {/* View All Photos Button - Mobile Responsive */}
          {images.length > 1 && (
            <button
              onClick={() => openCarousel(0)}
              className='absolute bottom-3 sm:bottom-4 right-3 sm:right-4 bg-black/70 hover:bg-black/80 text-white !px-3 sm:!px-4 !py-2 rounded-lg text-xs sm:text-sm font-medium transition-all backdrop-blur-sm'
            >
              <span className="hidden sm:inline">View All {images.length} Photos</span>
              <span className="sm:hidden">{images.length} Photos</span>
            </button>
          )}
        </div>

        {/* Thumbnail Gallery - Mobile Responsive */}
        {images.length > 1 && (
          <div className='flex gap-1 sm:gap-2 !mt-2 sm:!mt-3 overflow-x-auto !pb-2 px-1'>
            {images.slice(1, window.innerWidth < 640 ? 4 : 6).map((image, index) => (
              <div
                key={index + 1}
                className='relative flex-shrink-0 cursor-pointer group'
                onClick={() => openCarousel(index + 1)}
              >
                <img
                  src={image}
                  alt={`Property view ${index + 2}`}
                  className='w-16 h-12 sm:w-20 sm:h-16 lg:w-24 lg:h-20 object-cover rounded-md sm:rounded-lg hover:brightness-95 transition-all ring-2 ring-transparent hover:ring-blue-300'
                />
                <div className='absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-md sm:rounded-lg transition-all'></div>
              </div>
            ))}
            
            {/* Show More Button - Mobile Responsive */}
            {images.length > (window.innerWidth < 640 ? 4 : 6) && (
              <button
                onClick={() => openCarousel(window.innerWidth < 640 ? 4 : 6)}
                className='flex-shrink-0 w-16 h-12 sm:w-20 sm:h-16 lg:w-24 lg:h-20 bg-gray-100 hover:bg-gray-200 rounded-md sm:rounded-lg flexCenter text-gray-600 font-medium text-xs sm:text-sm transition-all border-2 border-dashed border-gray-300 hover:border-gray-400'
              >
                +{images.length - (window.innerWidth < 640 ? 4 : 6)}
              </button>
            )}
          </div>
        )}
      </div>

      {/* CONTAINER - Mobile Responsive Layout */}
      <div className="flex flex-col xl:flex-row gap-6 lg:gap-8">
        {/* LEFT SIDE */}
        <div className="flex-1">
          {/* Location - Mobile Responsive */}
          <p className='flex items-start gap-x-2 !mt-4 sm:!mt-5 !text-slate-800 text-sm sm:text-base'>
            <FaLocationDot className="mt-1 flex-shrink-0" />
            <span className="break-words">{data?.address}, {data?.city}, {data?.country}</span>
          </p>

          {/* Title and Price - Mobile Responsive */}
          <div className='flex flex-col sm:flexBetween !pt-3 gap-2 sm:gap-0'>
            <h4 className='!my-1 text-lg sm:text-xl lg:text-2xl font-bold line-clamp-2'>{data?.title}</h4>
            <div className='font-bold !text-green-600 text-xl sm:text-2xl lg:text-3xl'>{formatPrice(data?.price)}</div>
          </div>

          {/* City and Rating - Mobile Responsive */}
          <div className='flex flex-col sm:flexBetween !py-1 gap-2 sm:gap-0'>
            <h5 className='text-base sm:text-lg font-bold !my-1'>{data?.city}</h5>
            <div className='flex items-center gap-2'>
              <h4 className='text-black font-medium'>5.0</h4>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className='text-yellow-400 text-sm sm:text-base'
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Facilities - Mobile Responsive */}
          <div className='flex flex-wrap gap-x-3 sm:gap-x-4 !py-3 text-sm sm:text-base'>
            <div className='flexCenter gap-x-2 border-r !border-slate-900/50 !pr-3 sm:!pr-4 font-[500]'>
              <MdOutlineBed className="text-base sm:text-lg" /> {data?.facilities?.bedrooms || 0}
            </div>
            <div className='flexCenter gap-x-2 border-r !border-slate-900/50 !pr-3 sm:!pr-4 font-[500]'>
              <MdOutlineBathtub className="text-base sm:text-lg" /> {data?.facilities?.bathrooms || 0}
            </div>
            <div className='flexCenter gap-x-2 border-r !border-slate-900/50 !pr-3 sm:!pr-4 font-[500]'>
              <MdOutlineGarage className="text-base sm:text-lg" /> {data?.facilities?.parkings || 0}
            </div>
            <div className='flexCenter gap-x-2 font-[500]'>
              <CgRuler className="text-base sm:text-lg" />sqm
            </div>
          </div>

          {/* Property Details - Mobile Responsive */}
          <h4 className='text-lg sm:text-xl lg:text-2xl font-bold !mt-6 !mb-4'>Property Details</h4>
          <p className='!mb-4 !text-slate-950 text-sm sm:text-base leading-relaxed'>{data?.description}</p>

          {/* Booking Section - Mobile Responsive */}
          <div className='flex flex-col sm:flexBetween !pt-6 sm:!pt-7 gap-4 sm:gap-0'>
            {hasBooked ? (
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center">
                <Button
                  onClick={() => cancelBooking()}
                  variant='outline'
                  w={window.innerWidth < 640 ? "100%" : "50%"}
                  color='red'
                  disabled={cancelling}
                  size={window.innerWidth < 640 ? "md" : "lg"}
                >
                  Cancel Booking
                </Button>
                <p className='!text-red-600 text-sm sm:text-base font-medium'>
                   You've already booked a visit for {bookedVisits?.filter((booking) => booking?.id === id)[0].date}
                </p>
              </div>
            ) : (
              <Button
                onClick={() => validateLogin() && setModalOpened(true)}
                variant='filled'
                w={window.innerWidth < 640 ? "100%" : "50%"}
                color='green'
                size={window.innerWidth < 640 ? "md" : "lg"}
              >
                Book Visit
              </Button>
            )}
            <BookingModal
              opened={modalOpened}
              setOpened={setModalOpened}
              propertyId={id}
              email={user?.email}
            />
          </div>
        </div>

        {/* RIGHT SIDE (Map) - Mobile Responsive */}
        <div className="w-full xl:w-[40%] h-[300px] sm:h-[350px] lg:h-[400px] !mt-6 xl:!mt-0">
          <Map
            address={data?.address}
            city={data?.city}
            country={data?.country}
            coordinates={[data?.latitude, data?.longitude]}
          />
        </div>
      </div>

      {/* Image Carousel Modal */}
      <ImageCarousel
        opened={carouselOpened}
        setOpened={setCarouselOpened}
        images={images}
        initialIndex={selectedImageIndex}
      />
    </section>
  );
};

export default Property;