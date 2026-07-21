import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import images from './assets/images'
import './App.css'

function App() {
  const [currentIndex,setCurrentIndex]=useState(0)

  useEffect(()=>{
    let timer=setTimeout(()=>{
      handleNext()
    },6000)

    return ()=>clearTimeout(timer)
    
  },[currentIndex])

  function handleNext()
  {
    setCurrentIndex((prev) => (prev + 1) % images.length)
  }

  function handlePrev()
  {
    setCurrentIndex(prev=>(prev===0? images.length-1 : prev-1))
  }


return(
<>
  <button onClick={handlePrev}>
    Prev
  </button>
    <img className="imag" src={images[currentIndex]} alt="Alt"/>
  <button onClick={handleNext}>
  Next
  </button>
</>
)}


export default App
