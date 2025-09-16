import React from 'react'
import logo from '../assets/hospitologo.png'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400 nav-box'>
    <img className='w-44 cursor-pointer' src={logo} alt="logo" style={{ width: '100px', height: 'auto' }} />

      <ul className='hidden md:flex items-start gap-5 font-medium'>
        <NavLink>
            <li>HOME</li>
            <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto' />
        </NavLink>
        <NavLink>
            <li>ALL DOCTORS</li>
            <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto' />
        </NavLink>
        <NavLink>
            <li>ABOUT</li>
            <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto' />
        </NavLink>
        <NavLink>
            <li>CONTACT</li>
            <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto' />
        </NavLink>
      </ul>
      <div>
        <button>Create Account</button>
      </div>
    </div>

  )
}

export default Navbar
