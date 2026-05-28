import React from 'react'
import photo from './assets/photo3.jpg'

function Home() {
  return (
    <div className="h-full w-full relative" id="Home">
      <img src={photo} alt="photo" 
      className="h-full w-full object-cover" />
      <div className="absolute top-1/2 left-3 
      text-7xl font-bold text-yellow-300
       ">
        Together We Can 
        <br />
        Change
        <br /><span className="text-red-500
        tracking-wide">
THE WORLD</span>
      </div>
    </div>
  )
}

export default Home
