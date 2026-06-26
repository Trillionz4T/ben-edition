import React from 'react'
import { FaMailBulk, FaPhone } from 'react-icons/fa'
import { FaLocationDot } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import logo from "../assets/logo.png"

const Footer = () => {
  return (
    <footer className='!pt-28'>
      {/* Top Help + Contact Section */}
      <div className='max-padd-container flex items-start justify-between flex-col lg:flex-row gap-8 !py-6 !mb-7 bg-gradient-to-r from-black via-gray-800 to-white text-white lg:text-black'>
        <div className="max-w-md">
          <h4 className='h4 text-white lg:text-black'>We are always here to help</h4>
          <p className='text-gray-200 lg:text-gray-700'>
            Whether you&apos;re buying, selling, or just exploring your options, our team is ready to guide you every step of the way. Reach out anytime—we&apos;ve got you covered.
          </p>
        </div>

        <div className='flexStart flex-wrap gap-8'>
          <div className='flexCenter gap-x-6'>
            <FaLocationDot className="text-white lg:text-black" />
            <div>
              <h5 className='h5 text-white lg:text-black'>Location</h5>
              <p className='text-gray-200 lg:text-gray-700'>Nyali, Mombasa</p>
            </div>
          </div>
          <div className='flexCenter gap-x-6'>
            <FaPhone className="text-white lg:text-black" />
            <div>
              <h5 className='h5 text-white lg:text-black'>Phone</h5>
              <p className='text-gray-200 lg:text-gray-700'>+254 705 429 463</p>
              <p className='text-gray-200 lg:text-gray-700'>+254 723 753 607</p>
            </div>
          </div>
          <div className='flexCenter gap-x-6'>
            <FaMailBulk className="text-white lg:text-black" />
            <div>
              <h5 className='h5 text-white lg:text-black'>Email Support</h5>
              <p className='text-gray-200 lg:text-gray-700'>benford.edition@gmail.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Footer Content */}
      <div className='max-padd-container flex items-start justify-between flex-wrap !gap-12 !mt-12'>
        {/* logo - Left side */}
        <div className='flex flex-col max-w-sm gap-y-5'>
          <div>
            <Link to={"/"}>
              <img src={logo} alt="Benford Edition logo" className="h-16" />
            </Link>
          </div>
          <p className='!text-gray-900'>
            At Benford Edition, we simplify real estate by combining trusted listings with expert support. Your perfect home is just a step away.
          </p>
        </div>

        {/* Footer Links */}
        <div className='flexStart gap-7 xl:gap-x-36 flex-wrap'>
          <ul>
            <h4 className='h4 !mb-3'>Customer Service</h4>
            <li className='!my-2'><a href="https://wa.me/254723753607?text=Hello%2C%20Benford%20Edition%2C%20I%20have%20an%20inquiry" className='text-gray-30 regular-14 '>Help center</a></li>
            <li className='!my-2'><a href="https://wa.me/254705429463?text=Hello%2C%20Benford 20%Edition%%2C%20I%20am%20interested%20in%20your%20services" className='text-gray-30 regular-14 '>Contact</a></li>
            <li className='!my-2'><a href="https://wa.me/254723753607?text=Hello%2C%20Benford%20Edition%2C%20I%20have%20a%20complaint" className='text-gray-30 regular-14 '>Complaints</a></li>
          </ul>
          <ul>
            <h4 className='h4 !mb-3'>Legal</h4>
            <li className='!my-2'>
             <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
           
              </li>
            <li className='!my-2'>
            <Link to="/terms-conditions" className="hover:underline">Terms & Conditions</Link>
              </li>
            <li className='!my-2'>
            <Link to="/cookie-settings" className="hover:underline">Cookie Settings</Link>
              </li>

          </ul>
          <ul>
            <h4 className='h4 !mb-3'>Others</h4>
            <li className='!my-2'><a href="https://wa.me/254723753607?text=Hello%2C%20Benford%20Edition%2C%20I%20have%20an%20inquiry" className='text-gray-30 regular-14 '>Our teams</a></li>
            <li className='!my-2'><a href="/" className='text-gray-30 regular-14 '>Sustainability</a></li>
            <li className='!my-2'><a href="/" className='text-gray-30 regular-14 '>Press</a></li>
            <li className='!my-2'><a href="/" className='text-gray-30 regular-14 '>Newsletter</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
     <p className='max-padd-container medium-14 !py-2 !px-8 rounded flexBetween !mt-6 bg-gradient-to-r from-black via-gray-800 to-white text-white lg:text-black'>
  <span>{new Date().getFullYear()} Benford Edition</span>
  <span>
    A <a 
        href="https://wa.me/254705429463?text=Hello%2C%20Custos%20Stator%%2C%20I%20am%20interested%20in%20your%20services" 
        target="_blank" 
        rel="noopener noreferrer"
        className='font-bold !text-yellow-500'
      >
      Custos Stator
    </a> creation
  </span>
  <span className='font-bold'>&copy; All rights reserved</span>
</p>

    </footer>
  )
}

export default Footer
