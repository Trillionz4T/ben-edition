import React from 'react'
import { FaCheck, FaStar } from 'react-icons/fa'
import user3 from '../assets/testimonials/user3.jpg'
import user2 from '../assets/testimonials/team-3.jpg'
import property1 from '../assets/realty101.jpg'
import property2 from '../assets/img2.png'
import property3 from '../assets/real.jpeg'
import property4 from '../assets/real2.jpg'

const Testimonials = () => {
  return (
    <section className='max-padd-container bg-white py-16 xl:pt-28'>
      {/* CONTAINER */}
      <div className='grid grid-cols-1 lg:grid-cols-[2fr_5fr] gap-20 mb-16 rounded-2xl'>
        {/* LEFT SIDE */}
        <div className='flex items-start justify-between flex-col gap-10'>
          <h2 className='h2'>Customer Feedback and Experiences</h2>
          <div className='flex flex-col gap-1 bg-white !p-2 rounded ring-1 ring-slate-900/5'>
            <div className='flex text-green-500 gap-2'>
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <div className='medium-14'>
              What <b>Clients</b> are Saying
            </div>
          </div>
        </div>
        {/* RIGHT SIDE */}
       <div className='grid grid-cols-1 sm:grid-cols-2 gap-7'>
         {/*TESTIMONIAL CARD*/}
         <div className='rounded-lg !p-4 bg-white ring-1 ring-slate-900/5'>
           <div className='flexBetween'>
              <div className='flexCenter gap-x-2'>
                <img src={user3} alt="verified client" height={44} width={44} className='rounded-full'/>
                <h5 className='bold-16'>James K.</h5>
              </div>
              <div className='bg-green-500 text-white rounded-full flexCenter gap-x-2 !p-1 !px-2 text-xs font-semibold'>
                 <FaCheck />Verified
              </div>
           </div>
           <hr className='h-[1px] w-full !my-2'/>
           <div className='flex gap-x-1 text-green-500 !mt-5 !mb-1 text-xs'>
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
           </div>
           <h4 className='h4'>I had a great experience with this company.</h4>
           <p className='!text-slate-700'>Working with this team completely changed my experience as a buyer. They listened to what I wanted, guided me through the options, and made the entire process smooth. Their professionalism and market knowledge gave me confidence that I was in the right hands.</p>
           <div className='flex gap-x-1 !mt-5'>
            <img src={property1} alt="property image" height={44} width={44} className='rounded aspect-square object-cover'/>
            <img src={property2} alt="property image" height={44} width={44} className='rounded aspect-square object-cover'/>
           </div>
         </div>
         {/*TESTIMONIAL CARD*/}
         <div className='rounded-lg !p-4 bg-white ring-1 ring-slate-900/5'>
           <div className='flexBetween'>
              <div className='flexCenter gap-x-2'>
                <img src={user2} alt="verified client" height={44} width={44} className='rounded-full'/>
                <h5 className='bold-16'>Mugo M.</h5>
              </div>
              <div className='bg-green-500 text-white rounded-full flexCenter gap-x-2 !p-1 !px-2 text-xs font-semibold'>
                 <FaCheck />Verified
              </div>
           </div>
           <hr className='h-[1px] w-full !my-2'/>
           <div className='flex gap-x-1 text-green-500 !mt-5 !mb-1 text-xs'>
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
           </div>
           <h4 className='h4'>Appreciate the Support</h4>
           <p className='!text-slate-700'>The agents were incredible—responsive, reliable, and truly invested in helping me. From showcasing listings to handling negotiations, they took care of everything with expertise and care. I couldn&apos;t have asked for better service.</p>
           <div className='flex gap-x-1 !mt-5'>
            <img src={property3} alt="property image" height={44} width={44} className='rounded aspect-square object-cover'/>
            <img src={property4} alt="property image" height={44} width={44} className='rounded aspect-square object-cover'/>
           </div>
         </div>
        
       </div>
      </div>
    </section>
  )
}

export default Testimonials 