import React from 'react'

function Footer() {
  return (
    <div className=" justify-center
    p-4 bg-zinc-800
     text-white md:mt-45 h-50
     ">
        <div className="flex justify-between
        p-4">
            <div>
        <p className="text-xl text-white font-bold">Follow us on:</p>
        <div className="space-x-4 mt-2">
          <a href="https://www.facebook.com/shecanfoundation"
           className="text-zinc-400 hover:text-zinc-200">
            Facebook
          </a>
            <br />
          <a href="https://www.twitter.com/shecanfoundation"
           className="text-zinc-400 hover:text-zinc-200">
            Twitter
          </a>
          <br />
          <a href="https://www.instagram.com/shecanfoundation" 
          className="text-zinc-400 hover:text-zinc-200">
            Instagram
          </a>
        </div></div>
        <div>
            <h2 className="text-lg font-bold">Pages</h2>
            <ul className="mt-2">
              <li>
                <a href="#Home" className="text-zinc-400
                 hover:text-zinc-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#About" className="text-zinc-400
                 hover:text-zinc-200">
                  About
                </a>
              </li>
              <li>
                <a href="#Contact" className="text-zinc-400
                 hover:text-zinc-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      <p className="text-sm text-zinc-400 text-center
       border-t-1
      p-3 border-t-zinc-500">&copy; 
        2024 She Can Foundation. All rights reserved.</p>
    </div>
  )
}

export default Footer
