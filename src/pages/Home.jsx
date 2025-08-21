import React, { useRef } from 'react'
import bgImage from '../assets/Background.png';
import PopularDestination from '../components/PopularDestination';
import Services from '../components/Services';
import Clients from '../components/Clients';
export const Home = () => {
  const popularRef = useRef(null);

  const handleScroll = () => {
    if (popularRef.current) {
      popularRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return (
    <>
    <div className='relative h-screen bg-cover bg-center' style={{ backgroundImage: `url(${bgImage})` }}>
        <div className='absolute inset-0  bg-opacity-50 flex flex-col items-center justify-center' >
            <h1 className='text-4xl md:text-6xl font-bold text-white mb-4'>Explore the World with Us</h1>
            <p className='text-lg md:text-2xl text-white mb-8'>Discover amazing Hiking places at exclusive deals</p>
            <button 
              onClick={handleScroll}
              className='border text-white px-6 py-2 rounded-full text-lg md:text-xl hover:bg-blue-500 transform transition duration-300 hover:scale-105'>
                Get Started
            </button>
        </div>
    </div>
    <div ref={popularRef}>
      <PopularDestination />
    </div>
    <Services />
    <Clients />
    </>
  )
}

export default Home