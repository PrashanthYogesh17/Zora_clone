

import React from 'react'
import work from './assets/work.png';

const Choose = () => {
  return (
    <>
      <section className='flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between px-4 sm:px-10 md:px-[100px] lg:px-[200px] mt-[60px] md:mt-[100px]'>
        
       
        <div className='w-full md:w-1/2 text-center md:text-left'>
          <p className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight'>
            Choose Us with Confidence
          </p>

          <img
            src="https://lipsum.app/random/800x700"
            className='w-full md:w-[800px] h-auto rounded-3xl mt-10 md:mt-[100px] mx-auto md:ml-[-40px]'
            alt="Why Choose Us"
          />
        </div>

        
        <div className='w-full md:w-1/2 mt-16 md:mt-[100px] md:ml-[50px] lg:ml-[200px] text-center md:text-left'>

          <div className='border-b border-solid border-black pb-8'>
            <p className='text-3xl sm:text-4xl md:text-6xl font-bold mb-6'>Why Choose Us?</p>

            <p className='text-xl sm:text-2xl mt-6 font-bold'>01  Trusted Software Solutions</p>
            <p className='text-base sm:text-lg mt-3 font-medium text-gray-600'>
              We deliver reliable and scalable software products that help your business run with confidence and efficiency.
            </p>
          </div>

          <div className='border-b border-solid border-black pb-8 mt-10'>
            <p className='text-xl sm:text-2xl mt-6 font-bold'>02  Proven Digital Marketing</p>
            <p className='text-base sm:text-lg mt-3 font-medium text-gray-600'>
              With data-driven strategies, we ensure your brand grows online with measurable results you can trust.
            </p>
          </div>

          <div className='border-b border-solid border-black pb-8 mt-10'>
            <p className='text-xl sm:text-2xl mt-6 font-bold'>03  Creative Design Excellence</p>
            <p className='text-base sm:text-lg mt-3 font-medium text-gray-600'>
              Our designs inspire confidence by creating strong, memorable brand identities that stand out in any market.
            </p>
          </div>

          <div className='border-b border-solid border-black pb-8 mt-10'>
            <p className='text-xl sm:text-2xl mt-6 font-bold'>04  Professional Video Production</p>
            <p className='text-base sm:text-lg mt-3 font-medium text-gray-600'>
              We deliver reliable and scalable software products that help your business run with confidence and efficiency.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Choose
