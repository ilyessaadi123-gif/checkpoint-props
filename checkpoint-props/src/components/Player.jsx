import React from 'react'

const Player = ({player:{name,age,team,nationality,jerseyNumber,image}}) => {
  return (
    <div>
        <img src={image} alt="" />
        <div>
            <p>{name}</p>
            <p>{team}</p>
            <p>{jerseyNumber}</p>
            <p>age: {age}</p>
            <p>Nationality: {nationality}</p>

        </div>
      
    </div>
  )
}

export default Player
