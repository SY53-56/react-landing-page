import React from 'react'

export default function Form() {
  
  return (
    <form action="" className='flex w-[750px] max-w-full h-auto flex-col gap-5 p-4 mt-14'>
      
      {/* Input row: flex-1 ensures inputs fill the width */}
      <div className='flex gap-7 w-full flex-wrap'>
          <div className='flex flex-col gap-2 flex-1 min-w-[200px]'>
              <label htmlFor="name" className="font-medium">Your name</label>
              <input type="text" className='px-4 py-3 border border-gray-400 rounded outline-blue-500' id="name" placeholder='Your name'/>
          </div>
          <div className='flex flex-col gap-2 flex-1 min-w-[200px]'>
              <label htmlFor="email" className="font-medium">Your email</label>
              <input type="email" className='px-4 py-3 border border-gray-400 rounded outline-blue-500' id="email" placeholder='Your email'/>
          </div>
      </div>

      {/* Textarea */}
      <div className='flex flex-col gap-2 mt-4'>
          <label htmlFor="text" className="font-medium">Message</label>
          <textarea className='px-4 py-2 border border-gray-400 rounded outline-blue-500' name="text" id="text" rows={7} placeholder='Enter your message'></textarea>
      </div>

      {/* Button: self-center stops it from taking full width */}
      <button className='px-8 mt-5 py-2 rounded-md bg-blue-500 cursor-pointer text-white font-bold self-center hover:bg-blue-600 transition-colors'>
        Submit
      </button>

    </form>
  )
}