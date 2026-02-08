import React from 'react'
import Form from './Form'

export default function Contact() {
   
  return (
    <section id='Contact' className='mt-26 w-full flex flex-col items-center justify-center'>
          <h1 className="text-5xl font-bold text-center">
    Contact <span className="underline font-light  decoration-1 underline-offset-4'">With Us</span>
      </h1>
      <p className='text-gray-600 w-72 text-center mt-5'>Ready to Make a Move? Let’s Build Your Future Together</p>
      <Form/>
    </section>
  )
}
