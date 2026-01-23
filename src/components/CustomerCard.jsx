import { StarIcon } from 'lucide-react'
import React from 'react'

export default function CustomerCard({ item }) {
  // Create an array with a length equal to the rating
  // This allows us to map through it and return an icon for each index
  const renderStars = (rating) => {
    return [...Array(rating)].map((_, index) => (
      <StarIcon key={index} className="fill-yellow-400 text-yellow-400 w-5 h-5" />
    ));
  };

  return (
    <div className='w-96 border px-8 py-3 mt-5 h-auto flex flex-col border-none shadow-xl/30 items-center justify-center rounded-xl'>
      <img className='w-32 rounded-full mb-4' src={item.image} alt={item.name} />
      
      <h1 className='text-2xl font-bold'>{item.name}</h1>
      <h2 className='text-gray-600 mb-1'>{item.title}</h2>
      
      {/* Container for the stars */}
      <div className="flex gap-1 mb-2">
        {renderStars(item.rating)}
      </div>
      
      <p className='text-center text-gray-600 mt-3 italic'>"{item.text}"</p>
    </div>
  )
}