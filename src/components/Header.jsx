import React from 'react'
import {Link} from 'react-router-dom'
function Header() {
  return (
    <header className='flex justify-between py-3 px-5 items-center'>
          <div className=' flex gap-2 items-center'>
              <img src="logo.png" alt="logo" className=' h-20 animate-bounce'/> 
           <h2 className=' text-3xl font-bold bg-gradient-to-r from-[#f5795a] to-[#0206e8] bg-clip-text text-transparent'>A²I</h2>   
          </div>
          <nav>
              <ul className=' flex gap-3 items-center'>
                  <li><Link to="/home" className='text-xl font-semibold text-blue-600 hover:text-blue-800 hover:scale-110 transition-all duration-300'>Home</Link></li>
                  <li><Link to="/about" className='text-xl font-semibold text-purple-600 hover:text-purple-800 hover:scale-110 transition-all duration-300'>About</Link></li>
                  <li><Link to="/contact" className='text-xl font-semibold text-pink-600 hover:text-pink-800 hover:scale-110 transition-all duration-300'>Contact</Link></li>
              </ul>
          </nav>
    </header>
  )
}

export default Header