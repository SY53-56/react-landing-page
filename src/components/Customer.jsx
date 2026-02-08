import React from 'react'
import { testimonialsData } from '../assets/assets'
import CustomerCard from './CustomerCard'
export default function Customer() {

  return (
   <section id='Testimonials' className='mt-20 scroll-smooth w-full flex flex-col justify-center items-center px-4'>
    <h1 className='font-bold text-5xl text-center'>Customer <span className='font-light underline decoration-1 underline-offset-4'>Testimonials</span></h1>
    <p className='text-gray-600 w-72 text-center mt-8'>Real Stories from Those Who Found Home with Us</p>
     
 <div className='flex  flex-col items-center justify-center w-full   lg:flex-row gap-6 px-12'>
   {testimonialsData.map(item => <CustomerCard key={item.id} item={item}/>)}
 </div>

   </section>
  )
}
