import gsap from 'gsap'
import React from 'react'

export default function HeaderAnimation(ref) {
  gsap.from(ref.current,{
    y:-100,
    duration:1
  })
}
