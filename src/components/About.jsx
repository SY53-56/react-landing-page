import React from 'react'
import { assets } from '../assets/assets'

export default function About() {
  return (
 <section id='Abouts' className="flex w-full flex-col items-center mt-16">
  <h1 className="text-3xl lg:text-5xl font-bold px-6 text-center">
    About <span className="font-light underline decoration-2">Our Brand</span>
  </h1>

  <p className="text-center w-80 max-w-sm mt-4 lg:mt-2">
    Passionate About Properties, Dedicated to Your Vision
  </p>

  <div className="flex flex-col lg:flex-row w-full justify-center px-5 items-center mt-10 gap-10 px-4">

    <img
      className="w-full max-w-[400px] lg:max-w-[450px] h-auto object-contain"
      src={assets.brand_img}
      alt=""
    />

    <div className="flex flex-col gap-8 w-full max-w-md text-center px-6 lg:text-left">

      <div className="flex items-start  justify-between w-full">
        <div className='text-left'>
          <h1 className="text-4xl font-bold">10+</h1>
          <p className="text-gray-700">Years of Excellence</p>
        </div>
        <div className='text-left'>
          <h1 className="text-4xl font-bold">12+</h1>
          <p className="text-gray-700">Projects Completed</p>
        </div>
      </div>

      <div className="flex justify-between w-full">
        <div className='text-left'>
          <h1 className="text-4xl font-bold">20+</h1>
          <p className="text-gray-700">Mn. Sq. Ft. Delivereds</p>
        </div>
        <div className='text-left'>
          <h1 className="text-4xl font-bold">5+</h1>
          <p className="text-gray-700">Ongoing Projects</p>
        </div>
      </div>

      <p className="text-gray-700">
     Lorem, ipsum dolor sit amet consectetur adipisicing elit. Error, ad dicta aperiam a laboriosam doloribus fugit obcaecati sint. Reiciendis quae omnis enim officia? 
     Magni hic minus quam natus assumenda! Neque?
      </p>

      <button className="self-center lg:self-start text-white px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-md">
        Learn more
      </button>

    </div>
  </div>
</section>

  )
}
