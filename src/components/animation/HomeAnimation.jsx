import gsap from 'gsap'
import React from 'react'

export default function HomeAnimation(ref) {
    gsap.from(ref.current.querySelector(".box"),{
     y:-200,
     duration:1,
     scale:1,
     delay:0.1
    })
 
}
