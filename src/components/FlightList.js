import React from 'react'
import "./FlightList.css"
import FlightCard from './FlightCard'

const FlightList = () => {
  return (
    <div className='flight-list-section'>
      <ul>
        <li>
          <FlightCard />
        </li>
        <li>
          <FlightCard />
        </li>
      </ul>
      <ul>
        <li>
          <FlightCard />
        </li>
        <li>
          <FlightCard />
        </li>
      </ul>
    </div>
  )
}

export default FlightList
