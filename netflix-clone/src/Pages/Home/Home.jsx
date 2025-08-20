import React from 'react'
import './Home.css'
import Header from '../../Components/Header/Header'

const Home = () => {
  return (
    <div className='Home'>
      <Header />
      <img className='background' src="https://wallpapers.com/images/hd/stranger-things-aesthetic-desktop-hrz824k4nubtbmy3.jpg" alt="" />
      <div className="top">
        <p className='name'>Stranger Things</p>
        <button>Play</button>
        <button>My List</button>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto tenetur eos cupiditate alias id reprehenderit? Similique dolore fugiat nemo cupiditate!</p>

      </div>
    </div>
  )
}

export default Home