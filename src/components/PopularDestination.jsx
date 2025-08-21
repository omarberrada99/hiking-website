import React from 'react'
import Toubkal from '../assets/Toubkal.png';
import Tizi from '../assets/Tizi.png';
import Yagour from '../assets/Yagour.png';
import Cascade from '../assets/Cascade.png'; 

const destinations = [
    {
        image : Toubkal,
        title : 'Toubkal Mount',
        description :'Mount Toubkal is the highest mountain in North Africa, standing at 4,167 meters (13,671 feet) above sea level. It is located in the High Atlas Mountains of Morocco, about 60 km south of Marrakesh, within Toubkal National Park.'
    },
    {
        image : Tizi,
        title : 'Tachdirt Village',
        description :'Tachdirt is one of the highest inhabited villages in North Africa, located at around 2,300 meters (7,500 feet) above sea level in the Imlil Valley, near the base of Mount Toubkal — the highest peak in North Africa. It is part of the Toubkal National Park and lies within the Al Haouz Province of the Marrakesh-Safi region.'
    },
    {
        image : Yagour,
        title : 'Yagour Plateau',
        description :'The Yagour Plateau is a high-altitude plateau in the High Atlas Mountains of Morocco, located southeast of Marrakesh. It sits at around 2,000 to 2,700 meters elevation and is known for its lush pastures, seasonal Berber settlements, and especially for its prehistoric rock carvings (petroglyphs), some dating back thousands of years.'
    },
    {
        image : Cascade,
        title : 'Tizi Oussem Waterfall',
        description :'The Tizi Oussem Waterfall (also called Cascade d’Irhoulidene) is a scenic waterfall located near the Berber village of Tizi Oussem in the High Atlas Mountains of Morocco. Surrounded by rugged cliffs and pine forests, the waterfall is part of a popular hiking route that connects Imlil, Tizi Mzik Pass, and Azib Tamsoult'
    },
]
const PopularDestination = () => {
  return (
    <div className='py-12 bg-gray-100'>
        <div className='container mx-auto px-4'>
            <h2 className='text-3xl font-bold text-center mb-8'>Popular destinations</h2>
            <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                {destinations.map((city, index) =>
                <div key={index} className='bg-white rounded-lg shadow-md overflow-hidden cursor-pointer'>
                    <img src={city.image} alt={city.title} className='w-full h-48 object-cover transform transition duration-300 hover:scale-110' />
                    <div className='p-4'>
                        <h3 className='text-xl font-bold mb-2'>{city.title}</h3>
                        <p className='text-gray-600'>{city.description}</p>
                    </div>
                </div>
                )}
            </div>
        </div>
    </div>
  )
}

export default PopularDestination