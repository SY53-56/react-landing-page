//import { useEffect } from 'react'
import './App.css'
import About from './components/About'
import Contact from './components/Contact'
import Customer from './components/Customer'
import Footer from './components/Footer'
import Home from "./components/Home"
import Project from './components/Project'

function App() {


  return (
    <>
   <div className='relative'>

       <Home/>
       <About/>
       <Project/>
       <Customer/>
       <Contact/>
       <Footer/>
         </div>
       
 
    </>
  )
}

export default App
