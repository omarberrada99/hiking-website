import React from 'react'
import bgImage from '../assets/Background.png';
import gal2 from '../assets/Gallery/Gal2.png';

const About = () => {
  return (
    <div className='bg-gray-100'>
        <div className='relative h-screen bg-cover bg-center h-96' style={{ backgroundImage: `url(${bgImage})` }}>
                    <div className='absolute inset-0  bg-opacity-50 flex flex-col items-center justify-center' >
                        <h4 className='text-4xl md:text-6xl font-bold text-white mb-4'>About</h4>
                    </div>
         </div>

        <div className='container mx-auto px-4 py-12'>
            <div className=' grid grid-cols-1 md:grid-cols-2 gap-8'>
                <div className='aspect-[4/3] overflow-hidden rounded-lg shadow-md transform transition duration-300 hover:scale-105 bg-white'>
                    <img src={gal2} alt='about us' className='w-full h-full object-cover'/>
                </div>
                <div className='flex flex-col justify-center'>
                    <h3 className='text-2xl font-bold mb-4'>Who we are</h3>
                    <p className='text-gray-700 mb-4'> 
                        We are a passionate team of explorers, nature lovers, and local guides dedicated to sharing the breathtaking beauty of Morocco with the world.
                        Based in the heart of this diverse and vibrant country, our agency specializes in authentic hiking adventures that connect travelers with Morocco’s 
                        stunning landscapes—from the rugged peaks of the High Atlas Mountains to the serene dunes of the Sahara Desert.
                    </p>
                    <h3 className='text-2xl font-bold mb-4'>Our mission</h3>
                    <p className='text-gray-700 mb-4'>
                        Our mission is to inspire meaningful travel through immersive hiking experiences that celebrate Morocco’s natural beauty, rich culture, and warm 
                        hospitality. We aim to empower local communities, protect the environment, and promote sustainable adventure tourism that benefits both travelers and the places they explore.
                    </p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About