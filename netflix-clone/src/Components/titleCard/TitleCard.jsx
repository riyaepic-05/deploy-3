import React from 'react'
import './TitleCard.css'
import cards_data from '../../assets/assets/cards/Cards_data'

const TitleCard = ({title}) => {
  return (
    <div className='title-card'>
        <h2>{title?title: "Popular on Netflix"}</h2>
        <div className="card-list">
            {cards_data.map((card, index) => {
                return <div className="card" key={index}>
                    <img src={card.image} alt="" />
                    <p>{card.name}</p>
                </div>
            })}
        </div>
    </div>
  )
}

export default TitleCard