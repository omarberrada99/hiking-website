import React from 'react'
import { FaFacebookF, FaInstagram } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div className='bg-gray-800 p-4 text-white py-8'>
        <div className='container mx-auto px-4'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div>
                <h2 className='text-2xl font-bold mb-4'>Ghodfi adventures</h2>
                <p className='mb-4'>Your trusted partner for unforgettable hiking and cultural experiences across Morocco. Explore the mountains, connect with nature, and discover the heart of Berber heritage.</p>
            </div>
            <div className='flex flex-col md:items-center'>
                <h4 className='text-lg font-semibold'>Quick links</h4>
                <div className='flex flex-col mt-4 space-y-2'>
                    <Link to="/">Home</Link>
                    <Link to="/gallery">Gallery</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/about">About</Link>
                </div>
            </div>
            <div>
                <h2 className='text-xl font-bold mb-4'>Follow us</h2>
                <div className='flex space-x-4 mb-4'>
                    <a href="https://www.facebook.com/people/Ghodfi-Adil/100064930331461/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                      <FaFacebookF size={24} className='text-blue-500 hover:text-blue-600 cursor-pointer' />
                    </a>
                    <a href="https://www.instagram.com/ghodfi_adventures_sports/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <FaInstagram size={24} className='text-pink-500 hover:text-pink-600 cursor-pointer' />
                    </a>
                </div>
            </div>
        </div>
        <div className='flex justify-between mt-8 border-t border-gray-700 pt-4'>
            <p>&copy; 2025 Ghodfi adventures. All rights reserved. </p>
        </div>
        </div>
        
    </div>
  )
}

export default Footer