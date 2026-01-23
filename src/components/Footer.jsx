import React from 'react'
import { assets } from '../assets/assets'

export default function Footer() {
  return (
    <footer className='bg-gray-900 w-full flex flex-col items-center mt-40 py-10 px-6 h-auto text-white'>
      
      {/* 1. Changed w-80% to max-w-7xl and w-full */}
      <div className='flex flex-col lg:flex-row w-full max-w-7xl gap-y-10 items-start justify-between border-b border-gray-700 pb-10'>
        
        <div className='flex flex-col gap-2.5'>
          <img className='w-40' src={assets.logo_dark} alt="logo" />
          {/* 2. Removed fixed width w-[400px], used max-w-md instead */}
          <p className='max-w-md text-gray-400 text-sm leading-6'>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
            Lorem Ipsum has been the industry's standard dummy text.
          </p>
        </div>

        <div>
          <h1 className='text-xl font-bold'>Company</h1>
          <ul className='flex flex-col gap-3 mt-5 text-gray-400'>
            <li className='hover:text-white cursor-pointer'><a href="#Home">Home</a></li>
            <li className='hover:text-white cursor-pointer'><a href="#Abouts">About us</a></li>
            <li className='hover:text-white cursor-pointer'><a href="#Contact">Contact Us</a></li>
            <li className='hover:text-white cursor-pointer'><a href="#Home">Privacy policy</a></li>
          </ul>
        </div>

        <div className='w-full lg:w-auto mb-6 lg:mb-0'>
          <h1 className='text-xl font-bold'>Subscribe to our newsletter</h1>
          <p className='max-w-xs mt-5 text-gray-400 text-sm'>
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          {/* 3. Made input and button responsive */}
          <div className='flex flex-col sm:flex-row gap-2 mt-5'>
            <input 
              type="email" 
              placeholder='Enter your email' 
              className='bg-gray-800 px-4 py-2 rounded-md outline-none border border-gray-700 w-full focus:border-blue-500' 
            />
            <button className='px-6 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors'>
              Subscribe
            </button>
          </div>
        </div>

      </div>

      <p className='text-center text-sm font-medium mt-10 text-gray-500'>
        Copyright 2024 © Sahul yadav. All Right Reserved.
      </p>
    </footer>
  )
}