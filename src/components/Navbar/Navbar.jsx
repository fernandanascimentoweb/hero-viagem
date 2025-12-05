import React from 'react'
import './navbar.css'
import logo from '../../assets/logo_logo-removebg-preview.png'


const Navbar = () => {
  return (
    <div className='header'>
        <img src={logo} alt="logo empresa"  />

        <div className='nav-links'>
            <a href="#">Fight Rates</a>
            <a href="#">Check Schedules</a>
            <a href="#">Membership Plans</a>
        </div>

        <div className='btn-contato'>
            <a href="#">Contact Us</a>
        </div>
    </div>
  )
}

export default Navbar