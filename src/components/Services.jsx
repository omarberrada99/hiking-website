import React from 'react'
import { FaHiking, FaBicycle , FaCampground } from 'react-icons/fa';
import { GiBackpack } from 'react-icons/gi';



const services = [
    {
        icon : <FaHiking className="text-4xl text-blue-500" />,
        title : 'Guided Hiking Tours',
        description :'Explore Morocco’s most stunning trails with our experienced local guides. From day hikes to multi-day treks, we offer safe, immersive adventures tailored to all levels.'
    },
    {
        icon : <FaBicycle className="text-4xl text-blue-500" />,
        title : 'Guided Bicycle Tours',
        description :'Explore Morocco on two wheels! Join our expert-led cycling adventures through scenic routes, from coastal roads to mountain trails — perfect for all experience levels.'
    },
    {
        icon : <GiBackpack  className="text-4xl text-blue-500" />,
        title : 'Equipment Rental',
        description :'Travel light and rent high-quality hiking gear from us, including trekking poles, tents, sleeping bags, and more — perfect for travelers who prefer not to carry everything.'
    },
    {
        icon : <FaCampground  className="text-4xl text-blue-500" />,
        title : 'Cultural Village Experiences',
        description :'Combine hiking with authentic cultural encounters. Enjoy home-cooked meals, traditional Berber hospitality, and overnight stays in mountain villages along your trek.'
    },
]
const Services = () => {
  return (
    <div className='py-12 bg-gray-100'>
        <div className='container mx-auto px-4'>
            <h2 className='text-3xl font-bold text-center mb-8'>Our services</h2>
            <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                {services.map((service, index) =>
                <div key={index} className='bg-white rounded-lg shadow-md flex flex-col p-8 items-center cursor-pointer transform transition duration-300 hover:scale-110'>
                    <div className='mb-4'> {service.icon}</div>
                        <h3 className='text-xl font-bold mb-2'>{service.title}</h3>
                        <p className='text-gray-600'>{service.description}</p>
                </div>
                )}
            </div>
        </div>
    </div>
  )
}

export default Services