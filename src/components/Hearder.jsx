import React, { useEffect, useRef, useState } from 'react'
import { assets } from '../assets/assets'
import { MenuIcon, X } from 'lucide-react'
import gsap from 'gsap'
import HeaderAnimation from './animation/HeaderAnimation'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
 const headerRef = useRef()
  const toggleMenu = () => setIsOpen(prev => !prev)
  const closeMenu = () => setIsOpen(false)
  
  useEffect(()=>{
 const ctx = gsap.context(()=>{
 HeaderAnimation(headerRef)
 })
 return ()=>ctx.revert()
  },[])


  return (
    <header ref={headerRef} className="w-full relative flex py-5 justify-between items-center px-4 lg:px-20">
      {/* Logo */}
      <img src={assets.logo} alt="Logo" />

      {/* Desktop Menu */}
      <nav className="hidden lg:flex">
        <ul className="flex gap-10 text-white">
          <li><a href="#Home">Home</a></li>
          <li><a href="#Abouts">Abouts</a></li>
          <li><a href="#Projects">Project</a></li>
          <li><a href="#Testimonials">Testimonials</a></li>
        </ul>
      </nav>

      <button className="bg-white px-8 py-2 rounded-2xl hidden lg:flex">
        Signup
      </button>

      {/* Mobile Icon */}
      <div className="lg:hidden text-white cursor-pointer">
        {isOpen ? (
          <X size={28} onClick={closeMenu} />
        ) : (
          <MenuIcon size={28} onClick={toggleMenu} />
        )}
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-gray-400 flex flex-col items-center py-6 lg:hidden">
          <nav>
            <ul className="flex flex-col gap-4 items-center">
              <li onClick={closeMenu}><a href="#Home">Home</a></li>
              <li onClick={closeMenu}><a href="#Abouts">Abouts</a></li>
              <li onClick={closeMenu}><a href="#Project">Project</a></li>
              <li onClick={closeMenu}><a href="#Testimonials">Testimonials</a></li>
            </ul>
          </nav>

          <button
            onClick={closeMenu}
            className="bg-black text-white px-8 py-2 mt-4 rounded-2xl"
          >
            Signup
          </button>
        </div>
      )}
    </header>
  )
}
