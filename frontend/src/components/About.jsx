import React from 'react'
import about1 from '../assets/about3.jpeg'
import about2 from '../assets/realty101.jpg'
import { FaScreenpal, FaUpDown } from 'react-icons/fa6'
import { FaEnvelope, FaInbox, FaList, FaMap, FaMapMarkedAlt, FaUser } from 'react-icons/fa'

const About = () => {
  return (
    <section className='max-padd-container !pb-16 !xl:pb-28'>
      <div className='flex items-center flex-col lg:flex-row !gap-12'>
        {/* IMAGE LEFT-SIDE */}
        <div className='flex-1'>
          <div className='relative'>
            <img src={about1} alt="AboutImg" className='rounded-3xl' />
            <span className='absolute top-8 left-8 bg-slate-300 !px-2 rounded-full medium-14'>Mombasa</span>
          </div>
        </div>
        {/* INFO RIGHT-SIDE */}
        <div className='flex-1'>
          <h2 className='h2'>Redefining Real Estate, One Home at a Time</h2>
          <p className='!text-slate-950'>From first apartments to family homes and luxury estates, finding the right property should feel effortless. With clear, transparent experiences and modern tools, every step is designed to bring people closer to the spaces that match their vision and lifestyle.</p>
          <div className='flex flex-col gap-6 !mt-5'>
            <div className='flex !gap-3'>
                <FaScreenpal className='!text-secondary1'/>
                <p className='!text-slate-950'>Virtual property tours and viewings</p>
            </div>
            <div className='flex !gap-3'>
                <FaUpDown className='!text-secondary1'/>
                <p className='!text-slate-950'>Real-time market price updates</p>
            </div>
            <div className='flex !gap-3'>
                <FaMap className='!text-secondary1'/>
                <p className='!text-slate-950'>Interactive maps and property search</p>
            </div>
            <div className='flex !gap-3'>
                <FaMapMarkedAlt className='!text-secondary1'/>
                <p className='!text-slate-950'>Access to off-market properties</p>
            </div>
            <div className='flex !gap-3'>
                <FaEnvelope className='!text-secondary1'/>
                <p className='!text-slate-950'>Direct messaging with agents and service providers</p>
            </div>
          </div>
        </div>
      </div>

  {/* SECOND CONTAINER */}
      <div className='flex items-center flex-col lg:flex-row !gap-12 !mt-36'>
        {/* INFO LEFT-SIDE */}
        <div className='flex-1'>
          <h2 className='h2'>Building Trust, One Home at a Time</h2>
          <p className='!text-slate-950'>Every property begins with a dream—and we&apos;re here to bring it to life. With verified listings, expert support, and a trusted platform, we make every search safe, simple, and rewarding—helping you find not just a property, but a place to call home.</p>
          <div className='flex flex-col gap-6 !mt-5'>
            <div className='flex !gap-3'>
                <FaList className='!text-secondary1'/>
                <p className='!text-slate-950'>In-App scheduling for property viewings</p>
            </div>
            <div className='flex !gap-3'>
                <FaInbox className='!text-secondary1'/>
                <p className='!text-slate-950'>One-on-One communication with agents</p>
            </div>
            <div className='flex !gap-3'>
                <FaUser className='!text-secondary1'/>
                <p className='!text-slate-950'>Verified agent and realtor contacts</p>
            </div>
            <div className='flex !gap-3'>
                <FaMapMarkedAlt className='!text-secondary1'/>
                <p className='!text-slate-950'>Access to off-plan properties</p>
            </div>
          </div>
        </div>
         {/* IMAGE LEFT-SIDE */}
        <div className='flex-1'>
          <div className='relative'>
            <img src={about2} alt="AboutImg" className='rounded-3xl' />
            <span className='absolute top-8 left-8 bg-slate-300 !px-2 rounded-full medium-14'>Nairobi</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About