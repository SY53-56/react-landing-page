import React, { useEffect, useRef } from 'react'
import { assets } from "../assets/assets"
import Hearder from './Hearder'
import HomeAnimation from './animation/HomeAnimation'
import gsap from 'gsap'
export default function Home() {
  const homeRef= useRef()
  useEffect(()=>{
      const ctx = gsap.context(()=>{
         HomeAnimation(homeRef)
      })
      return ()=>ctx.revert()
  },[])
  return (
    <section ref={homeRef}
      className="h-screen bg-cover bg-center z-50"
      style={{ backgroundImage: `url(${assets.header_img})` }}
    >
            <Hearder />

           <div className=' box w-full gap-10 flex flex-col items-center mt-64 lg:mt-48'>
               <h1 className='text-center text-5xl md:text-4xl lg:text-[5rem] md:w-full font-bold text-white  xl:w-[50%]'>Explore homes that fit your dreams</h1>
               <div className='flex gap-5'>
                <button className='border-white border cursor-pointer text-white px-5 py-2 bg-transparent text-[20px] rounded-md '>Projects</button>
                <button className=' text-white cursor-pointer  px-5 py-2 bg-blue-600 hover:bg-blue-700 transition-all duration-500 text-[20px] rounded-md '>Contacts</button>
               </div>
           </div>
    </section>
  )
}
