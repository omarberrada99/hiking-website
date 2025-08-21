import React from 'react'
import client1 from '../assets/client1.png';
import client2 from '../assets/client2.png';
import client3 from '../assets/client3.png';


const testimonials = [
  {
    name: 'Amine El Fassi',
    image: client1,
    text: 'An unforgettable experience! The hike was well-organized, and the views from the Atlas Mountains were simply breathtaking.',
    location: 'Fès, Morocco',
  },
  {
    name: 'Sofia Benali',
    image: client3,
    text: 'Loved every moment of the trek! Our guide was super friendly and the Berber village stay was a beautiful cultural touch.',
    location: 'Casablanca, Morocco',
  },
  {
    name: 'Youssef Ait Taleb',
    image: client2,
    text: 'The Toubkal summit hike was challenging but so rewarding. Highly recommend for adventure lovers!',
    location: 'Agadir, Morocco',
  },
];

const Clients = () => {
  return (
    <div className='py-12 bg-gray-100'>
        <div className='container mx-auto px-4'>
            <h2 className='text-3xl font-bold text-center mb-8'>What our clients say</h2>
            <div className='grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
                {testimonials.map((testimonial, index) =>
                <div key={index} className='bg-white rounded-lg shadow-md p-6 text-center cursor-pointer transform transition duration-300 hover:scale-110'>
                    <img src={testimonial.image} alt=''  className='w-24 h-24 rounded-full mx-auto mb-4'/>
                        <h3 className='text-xl font-bold mb-2'>{testimonial.name}</h3>
                        <p className='text-gray-600'>{testimonial.location}</p>
                        <p className='text-gray-600 italic'>{testimonial.text}</p>
                </div>
                )}
            </div>
        </div>
    </div>
  )
}

export default Clients