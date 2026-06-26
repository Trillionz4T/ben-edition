import React from 'react'
import { Link } from 'react-router-dom'
import { VscSettings } from 'react-icons/vsc'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Autoplay } from 'swiper/modules';
import Item from './Item';
import { PuffLoader } from 'react-spinners';
import useProperties from '../hooks/useProperties';

const Properties = () => {
  const { data, isLoading, isError } = useProperties();

  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-64'>
        <PuffLoader color="#555" />
      </div>
    )
  }

  if (isError) {
    return (
      <div className='font-semibold text-center !text-red-500 !p-32'>
        Failed to load properties
      </div>
    )
  }

  return (
   <section className='max-padd-container'>
    <div className='!py-16 !xl:py-28 rounded-3xl'>
      <span className='medium-18'>Your Future Home Awaits!</span>
      <h2 className='h2'>Explore Our Properties</h2>
      <div className='flexBetween !mt-8 !mb-6'>
        <h5>
          <span className='font-bold'>Showing {data?.length || 0}</span> out of 500+ properties
        </h5>
        <Link to={'/listing'}>
          <VscSettings className=' !text-slate-950 !text-3xl cursor-pointer hover:text-gray-300 transition'/>
        </Link>
      </div>
      {/* CONTAINER */}
      <Swiper
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          600: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1124: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1300: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        }}
        modules={[Autoplay]}
        className="h-[488px] !md:h-[533px] xl:h-[422px] !mt-5"
      >
        {data?.slice(0, 6).map((property) => (
          <SwiperSlide key={property.id}>
            <Item property={property} />
          </SwiperSlide>
        ))}     
      </Swiper>
    </div>
   </section>
  )
}

export default Properties
