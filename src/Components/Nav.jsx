import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <nav className="bg-white shadow-md w-full px-10 py-4 flex justify-between items-center">
      
      <h1 className="text-2xl font-bold text-purple-600">MySite</h1>

      <ul className="flex gap-8 text-lg font-semibold">
        <NavLink 
          to="/" 
          className="text-gray-600 hover:text-purple-600 transition"
        >
          Home
        </NavLink>

        <NavLink 
          to="/about" 
          className="text-gray-600 hover:text-purple-600 transition"
        >
          About
        </NavLink>

        <NavLink 
          to="/contacts" 
          className="text-gray-600 hover:text-purple-600 transition"
        >
          Contact
        </NavLink>
      </ul>

    </nav>
  )
}

export default Nav
