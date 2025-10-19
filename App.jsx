
import React from 'react'
import zoraLogo from './assets/zora.png';
import { MdArrowOutward } from "react-icons/md";

const App = () => {
  return (
    <div className='bg-white min-h-screen'>
      
      <div>
        <nav className='flex items-center justify-between shadow-xl px-4 py-3 md:px-10'>
          <img
            src={zoraLogo}
            alt="Zora Networks"
            className="w-20 h-20 md:w-28 md:h-28 hover:opacity-80 transition-all duration-300"
          />

          
          <ul className='hidden md:flex items-center gap-7 justify-items-center me-14'>
            <li className='font-bold text-lg md:text-2xl hover:text-green-500'>Home</li>
            <li className='font-bold text-lg md:text-2xl hover:text-green-500'>About</li>
            <li className='font-bold text-lg md:text-2xl hover:text-green-500'>Services</li>
            <li className='font-bold text-lg md:text-2xl hover:text-green-500'>Courses</li>
            <li className='font-bold text-lg md:text-2xl hover:text-green-500'>Contact</li>
          </ul>

         
          <div className='md:hidden'>
            <div className="w-8 h-1 bg-gray-800 mb-1"></div>
            <div className="w-8 h-1 bg-gray-800 mb-1"></div>
            <div className="w-8 h-1 bg-gray-800"></div>
          </div>
        </nav>
      </div>

      
      <div className='flex flex-col md:flex-row container mx-auto justify-center items-center gap-6 md:gap-2 my-80 px-6 md:px-0'>
        
        <div className='flex flex-col w-full md:w-1/2 m-2 text-center md:text-left'>
          <h3 className='text-lg md:text-6xl text-gray-500'>Web Development and Design</h3>
          <h2 className='text-2xl md:text-4xl text-blue-600 mt-5'>Crown Your Business with</h2>
          <h1 className='text-3xl md:text-5xl text-green-400 mt-6'>Zora Networks</h1>
          <p className='text-base md:text-2xl text-gray-700 mt-6 mx-auto md:mx-0 max-w-[90%] md:max-w-[500px]'>
            Premium Web Development with purpose, performance, and prestige
            driving results and reflecting your brand’s true vision.
          </p>

          <button className='relative w-fit mx-auto md:mx-0 bg-blue-100 text-green-700 px-5 py-2 mt-8 text-lg md:text-2xl rounded-full border border-gray-300 shadow-xl hover:bg-amber-200 hover:text-black hover:scale-105 transition-all duration-500 ease-in-out'>
            Let's Start
            <MdArrowOutward className='inline-block ml-2 text-2xl md:text-3xl align-middle transition-transform duration-300 group-hover:translate-x-1' />
          </button>
        </div>

        
        <div className='flex justify-center md:justify-end w-full md:w-1/2 mt-10 md:mt-0 mr-[10px]'>
          <img
            src={zoraLogo}
            alt="Zora Networks"
            className='w-48 h-48 md:w-300 md:h-200 object-contain hover:scale-105 transition-transform duration-500  '
          />
        </div>
      </div>
    </div>
  )
}

export default App
