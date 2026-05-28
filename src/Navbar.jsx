

const Navbar = () => {
  return (
    <nav className=" h-16 flex items-center 
    justify-between px-4">
     <div className="text-red-500 text-3xl 
     font-bold letter-spacing-3"> 
        SHE CAN!
     </div>
     <div className="flex space-x-4">
       <div>
            <a href="#Home" className="text-zinc-500
             hover:text-zinc-300 px-3 
             py-2 rounded-md text-sm font-medium">Home</a>
       </div>
       <div>
            <a href="#About" className="text-zinc-500
             hover:text-zinc-300 px-3 
             py-2 rounded-md text-sm font-medium">About</a>
       </div>
       <div>
            <a href="#Contact" className="text-zinc-500
             hover:text-zinc-300 px-3 
             py-2 rounded-md text-sm font-medium">Contact</a>
       </div>
     </div>
    </nav>
  )
}

export default Navbar