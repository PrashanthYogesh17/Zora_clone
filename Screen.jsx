
import React from 'react'
import bulb from './assets/bulb.jpeg';

const Screen = () => {
  return (
    <section className='bg-gray-100 p-5 sm:p-8 rounded-2xl shadow-gray-300'>
      <div className='flex flex-col lg:flex-row container mx-auto mt-[60px] sm:mt-[100px] pb-[60px] sm:pb-[100px] px-4 sm:px-8'>

        
        <div className='flex justify-center lg:justify-start'>
          <img
            src={bulb}
            className='w-[90%] sm:w-[400px] h-auto rounded-2xl shadow-2xl object-cover'
            alt="About"
          />
        </div>

       
        <div className='flex flex-col mt-10 lg:mt-0 lg:ml-[60px]'>
          <h2 className='text-3xl sm:text-4xl font-bold text-start mt-5'>About Us</h2>
          <h3 className='text-xl sm:text-2xl font-bold text-start mt-3 text-blue-400'>Our Philosophy</h3>
          <p className='text-base sm:text-xl text-cyan-900 mt-3 max-w-md leading-relaxed'>
            We deliver modern and scalable web solutions that reflect vision and value. Every pixel is placed with purpose.
          </p>
        </div>

       
        <div className='mt-12 lg:mt-0 lg:ml-[100px] text-center lg:text-left'>
          <h2 className='text-3xl sm:text-5xl lg:text-7xl font-bold mb-6 sm:mb-[60px] leading-tight'>
            Creating Smart Solutions
          </h2>
          <p className='text-base sm:text-xl mt-3 text-blue-400 mb-4 sm:mb-[30px]'>
            We empower businesses through innovative, high-performance digital solutions that combine creativity and technology.
          </p>
          <p className='text-base sm:text-xl mt-3 text-gray-700 max-w-xl mx-auto lg:mx-0 leading-relaxed'>
            Our team of passionate designers transforms your ideas into reality — from initial concept to flawless execution — crafting spaces that embody elegance, intention, and individuality.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Screen
