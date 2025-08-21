import React from 'react'
import './Home.css'
import Header from '../../Components/Header/Header'
import hero_benner from '../../assets/assets/hero_banner.jpg'
import hero_title from '../../assets/assets/hero_title.png'
import play_icon from '../../assets/assets/Play_icon.png'
import info_icon from '../../assets/assets/info_icon.png'
import TitleCards from '../../Components/TitleCard/TitleCard'

const Home = () => {
  return (
    <div className='Home'>
      <Header />
      <div className="hero">
        <img className='background' src={hero_benner} alt="" />
        <div className="top">
          <img src={hero_title} alt="" className='caption-img' />
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto tenetur eos cupiditate alias id reprehenderit? Similique dolore fugiat nemo cupiditate!</p>
          <div className="hero-btns">
            <button className='btn'><img src={play_icon} alt="" />Play</button>
            <button className='btn dark-btn'><img src={info_icon} alt="" />More Info</button>
          </div>
          <TitleCards />
        </div>
      </div>
      <div className="more-cards">
        <TitleCards title={"Blockbuster Movies"}/>
        <TitleCards title={"Only on Netflix"}/>
        <TitleCards title={"Upcoming"}/>
        <TitleCards title={"Top Pics for You"}/>
      </div>
    </div>
  )
}

export default Home