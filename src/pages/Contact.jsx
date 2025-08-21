import React from 'react'
import bgImage from '../assets/Background.png';
import {FaEnvelope,FaMapMarkedAlt,FaPhone} from 'react-icons/fa'
const Contact = () => {
  return (
    <div className='bg-gray-100'>
        <div className='relative h-screen bg-cover bg-center h-96' style={{ backgroundImage: `url(${bgImage})` }}>
                    <div className='absolute inset-0  bg-opacity-50 flex flex-col items-center justify-center' >
                        <h4 className='text-4xl md:text-6xl font-bold text-white mb-4'>Contact</h4>
                    </div>
         </div>
         <div className='container mx-auto px-4 py-12'>
            <div className='grid gap-8 sm:grid-cols-1 md:grid-cols-2'>
                <div className='bg-white rounded-lg shadow-md p-6'>
                    <h3 className='text-xl font-bold mb-4'>Contact details</h3>
                    <div className='flex items-center mb-4'>
                        <FaEnvelope className='text-blue-500 mr-2' />
                        <p>ghodfia@gmail.com</p>
                    </div>
                    <div className='flex items-center mb-4'>
                        <FaPhone className='text-blue-500 mr-2' />
                        <p>+212645331581</p>
                    </div>
                    <div className='flex items-center'>
                        <FaMapMarkedAlt className='text-blue-500 mr-2' />
                        <p>xxx,Marrakech,Morocco</p>
                    </div>
                </div>

                <div className='bg-white rounded-lg shadow-md p-6'>
                    <h3 className='text-xl font-bold mb-4'>Get in touch</h3>
                    <form>
                        <div className='mb-4'>
                            <label htmlFor='Name' className='block text-gray-700 mb-2'>Name</label>
                            <input type='text' placeholder='Enter Name' className='w-full p-2 border border-gray-300 rounded' />
                        </div>
                        <div  className='mb-4'>
                            <label htmlFor='Email' className='block text-gray-700 mb-2'>Email</label>
                            <input type='email' placeholder='Enter Email' className='w-full p-2 border border-gray-300 rounded' />
                        </div>
                        <div  className='mb-4'>
                            <label htmlFor='Message' className='block text-gray-700 mb-2'>Message</label>
                            <textarea type='' id=''  placeholder='Write Message' className='w-full p-2 border border-gray-300 rounded'> </textarea>
                        </div>
                        <button type='submit' className='py-2 px-4 bg-blue-500 text-white rounded'>Send message</button>
                    </form>
                </div>
            </div>
         </div>
    </div>
  )
}

export default Contact