import React, { useEffect, useState } from 'react'
import CountUp from 'react-countup';
import {LiaCertificateSolid} from 'react-icons/lia'

const Achievements = () => {
  
   const [isVisible, setisVisible] = useState(false) 

   const statistics = [
    {label: "Happy Clients", value: 10},
    {label: "Properties completed", value: 4.5},
    {label: "Properties Rented", value: 1},
    {label: "Properties Available", value: 2},
   ]

   useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        const top = aboutSection.getBoundingClientRect().top;
        const isVisible = top < window.innerHeight - 100;
        setisVisible(isVisible);
      }
    }
    window.addEventListener('scroll', handleScroll)
    // clean up to remove the event listener
    return () => window.removeEventListener('scroll', handleScroll)
   }, [])

  return (
    <section id='about' className='mx-auto max-w-[1440px]'>
      {/* CONTAINER */}
      <div className='flex flex-col xl:flex-row'>
        {/* LEFT SIDE */}
        <div className='flex-[6] flex justify-center flex-col bg-[#141414] text-white !px-6 !lg:px-12 !py-16'>
          <h2 className='h2 !pt-8'>Our Achievements</h2>
          <p className='!py-5 text-white max-w-[47rem]'>Our platform connects buyers to dream homes, helps owners close deals faster, and empowers agents with tools to showcase properties. From apartments to luxury estates, we make property discovery seamless and transparent—earning the trust of buyers, sellers, and investors alike.</p>
          {/* STATISTICS CONTAINER */}
          <div className='flex flex-wrap gap-4'>
            {statistics.map((statistics, index) => (
              <div key={index} className='!p-8 rounded-lg'>
                <div className='flex items-center gap-1'>
                   <CountUp start={isVisible ? 0 : null} end={statistics.value} duration={10} delay={1}>
                      {({ countUpRef }) => (
                           <h3 ref={countUpRef} className='text-5xl font-sans'></h3>
                      )}
                   </CountUp>
                   <h4 className='regular-32'>k+</h4>
                </div>
                <p className='text-white !capitalize !pt-2'>{statistics.label}</p>
              </div>
            ))}
          </div>
        </div>
        {/* RIGHT SIDE */}
        <div className='flex-[2] relative bg-primary !px-6 lg:px-12 !py-16 flexCenter'>
           <div className='p-4 rounded-lg flexCenter flex-col xl:-rotate-90'>
              <span className='relative bottom-8 p-3 flex items-center rounded-full'><LiaCertificateSolid className='text-5xl text-black'/></span>
              <span className='relative-bottom'>Every achievement reflects our mission to simplify real estate and bring people closer to the spaces they envision.</span>
           </div>
        </div>
      </div>
    </section>
  )
}

export default Achievements