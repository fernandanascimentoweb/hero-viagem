import React from 'react'
import './hero.css'
import Navbar from '../Navbar/Navbar'


const Hero = () => {
  return (
    <div className='hero'>
      <Navbar />

      <div className='text'>
        <h1>Find Cheap Flights On A Click</h1>
        <p>Book in Advance and Get Membership Card to Save Some Points <br /> which can be used for future purchases.</p>

        <div className='form'>
          <select>
            <option value="">Location</option>
            <option value="paris">Paris</option>
            <option value="londres">Londres</option>
            <option value="eua">Eua</option>
            <option value="china">China</option>
          </select>

          <select>
            <option value="">Choose a Category</option>
            <option value="viagem">Viagem</option>
            <option value="hospedagem">Hospedagem</option>
            <option value="restaurante">Restaurante</option>
          </select>

          <div className='btn-check'>
            Check Fights
          </div>
        </div>
      </div>

    </div>
  )
}

export default Hero