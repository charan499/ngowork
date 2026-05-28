import React from 'react'
import photo from './assets/photo1.jpg'

function About() {
  return (
    
        <div className="h-full w-full 
        flex justify-between gap-5 p-20" id="About">
          <div>
          <img src={photo} alt="photo" className="h-100 rounded-lg" /></div>
            <div className="ml-10 text-2xl font-bold text-zinc-500
            w-1/2">
              <h1 className="text-5xl
               font-bold text-red-500
               tracking-wider">About Us</h1>
              <p className="text-zinc-500 font-medium text-lg mt-5">
                We are She Can Foundation, a non-governmental organization registered under the Indian Society Act, 1860, dedicated to empowering women and creating a more equitable society. We provide support, resources, and training to women in communities across the globe, working closely with local organizations, governments, and communities to ensure that our programs are effective and sustainable. 
                Through advocacy campaigns and initiatives, we raise awareness of women's issues.
              </p>
            </div>
        </div>
    
  )
}

export default About
