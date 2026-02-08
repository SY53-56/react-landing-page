import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import React, { useRef } from 'react'
import { projectsData } from "../assets/assets"
import Card from './Card'

export default function Project() {
  const sliderRef = useRef(null)

  const scrollLeft = () => {
    console.log( "ghashhkhkfd",sliderRef.current.scrollLeft -= 380)
  sliderRef.current.scrollBy({ left: 350, behavior: "smooth" })
  }

  const scrollRight = () => {
    sliderRef.current.scrollBy({left:-350 , behavior:"smooth"})
  }

  return (
    <section id='Projects' className="mt-36 relative flex w-full flex-col items-center">

      <h1 className="text-4xl font-bold text-center">
        Projects <span className="underline font-light  decoration-1 underline-offset-4'">Completed</span>
      </h1>

      <p className="text-gray-700 w-80 text-center mt-3">
        Crafting Spaces, Building Legacies—Explore Our Portfolio
      </p>

      {/* Arrows */}
      <div className="absolute right-4 top-36 lg:right-52 flex gap-3">
        <button onClick={scrollLeft } className="p-2 bg-gray-400 rounded-md">
          <ArrowRightIcon />
        </button>
        <button onClick={scrollRight} className="p-2 bg-gray-400 rounded-md">
          <ArrowLeftIcon />
        </button>
      </div>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="w-full transition-all duration-500 max-w-6xl mt-32 overflow-x-auto scroll-smooth px-4"
      >
        <div className="flex gap-6 scroll-smooth duration-500">
          {projectsData.map(item => (
            <Card key={item.title} item={item} />
          ))}
        </div>
      </div>

    </section>
  )
}
