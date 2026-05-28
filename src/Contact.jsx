import React from 'react'
import {useState} from 'react'
import photo from './assets/photo2.jpg'

function Contact() {
  const [name, setName] = useState('')
  

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thank you, ${name}, for reaching out to us! We will get back to you soon.`)
  }

  return (
    <div id="Contact">
      <h1 className="text-5xl font-bold text-center
      relative mb-10 tracking-wider">Contact Us</h1>
      <img src={photo} alt="photo" 
      className="absolute object-cover rounded-lg" />
      <div  className="mt-20 absolute flex
      justify-center items-center w-full h-full p-10">
      <p className="text-3xl font-bold text-white mb-10
      w-1/2 text-center">
        Have questions or want to get involved? Reach out to us!
      </p>
      <form className=" mx-auto
        p-8 rounded-lg shadow-md">
        <div className="mb-4">
          <label htmlFor="name" className="block text-white font-bold mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            className="shadow appearance-none border rounded w-full py-2 px-3 
            text-blue-300 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-white font-bold mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="shadow appearance-none border rounded w-full py-2
             px-3 text-blue-300 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="message" className="block text-white font-bold mb-2">
            Message
          </label>
          <textarea
            id="message"
            rows={4}
            className="shadow appearance-none border rounded w-full py-2
             px-3 text-blue-300 leading-tight focus:outline-none focus:shadow-outline"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700
           text-white font-bold py-2 px-4 rounded
            focus:outline-none focus:shadow-outline"
            onClick={handleSubmit}
        >
          Send Message
        </button>
        <p className="text-white text-center mt-4"
        >
         
        </p>
      </form></div>
    </div>
  )
}

export default Contact
