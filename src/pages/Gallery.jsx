import React from 'react'
import bgImage from '../assets/Background.png';
import gal1 from '../assets/Gallery/Gal1.png';
import gal2 from '../assets/Gallery/Gal2.png';
import gal3 from '../assets/Gallery/Gal3.png';
import gal4 from '../assets/Gallery/Gal4.png';
import gal5 from '../assets/Gallery/Gal5.png';
import gal6 from '../assets/Gallery/Gal6.png';
import gal7 from '../assets/Gallery/Gal7.png';
import gal8 from '../assets/Gallery/Gal8.png';
import gal9 from '../assets/Gallery/Gal9.png';

const images = [gal1, gal2, gal3, gal4, gal5, gal6, gal7, gal8, gal9];

const Gallery = () => {
  return (
    <div>
        <div className='relative h-screen bg-cover bg-center h-96' style={{ backgroundImage: `url(${bgImage})` }}>
            <div className='absolute inset-0  bg-opacity-50 flex flex-col items-center justify-center' >
                <h4 className='text-4xl md:text-6xl font-bold text-white mb-4'>Gallery</h4>
            </div>
        </div>
        <div className='container mx-auto px-4 py-12'>
            <div className='grid gap-6 grid-cols-1 md:grid-cols-3 lg:grid-cols-4'>
                {images.map(image => (
                    <div className='aspect-[4/3] overflow-hidden rounded-lg shadow-md transform transition duration-300 hover:scale-105 bg-white'>
                        <img  src={image} alt='' className='w-full h-full object-cover'/>
                    </div>
                ))}
            </div>

        </div>
    </div>
    
  )
}

export default Gallery