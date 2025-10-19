




import React from 'react'

const Services = () => {
  return (
    <>
     
      <div>
        <h1 className='text-3xl sm:text-4xl text-center text-cyan-700 mt-[100px] sm:mt-[200px] font-bold'>
          Our Services
        </h1>
      </div>

      
      <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-10 sm:gap-[100px] mt-[80px] sm:mt-[100px] px-4 sm:px-0">
        {/* Card 1 */}
        <div className="tilt-card w-[90%] sm:w-80 h-auto sm:h-96 bg-gradient-to-br from-purple-700 to-pink-500 rounded-2xl shadow-2xl relative cursor-pointer transition-all duration-300 ease-out hover:scale-105">
          <div className="p-6 flex flex-col h-full justify-between relative z-10">
            <div className='mt-[30px] sm:mt-[50px]'>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center sm:text-left">Website Development</h2>
              <p className="text-gray-200 text-sm sm:text-base text-center sm:text-left">
                Professional, responsive, and scalable websites built to deliver exceptional user experiences and business results.
              </p>
            </div>
            <div className="mt-6">
              <button className="w-full py-2 bg-white text-purple-700 rounded-lg font-semibold hover:scale-105 transition">
                Explore Now
              </button>
            </div>
          </div>
        </div>

       
        <div className="tilt-card w-[90%] sm:w-80 h-auto sm:h-96 bg-gradient-to-br from-purple-700 to-pink-500 rounded-2xl shadow-2xl relative cursor-pointer transition-all duration-300 ease-out hover:scale-105">
          <div className="p-6 flex flex-col h-full justify-between relative z-10">
            <div className='mt-[30px] sm:mt-[50px]'>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center sm:text-left">Mobile App Development</h2>
              <p className="text-gray-200 text-sm sm:text-base text-center sm:text-left">
                Custom iOS and Android apps designed for performance, scalability, and engaging user experiences.
              </p>
            </div>
            <div className="mt-6">
              <button className="w-full py-2 bg-white text-purple-700 rounded-lg font-semibold hover:scale-105 transition">
                Explore Now
              </button>
            </div>
          </div>
        </div>

  
        <div className="tilt-card w-[90%] sm:w-80 h-auto sm:h-96 bg-gradient-to-br from-purple-700 to-pink-500 rounded-2xl shadow-2xl relative cursor-pointer transition-all duration-300 ease-out hover:scale-105">
          <div className="p-6 flex flex-col h-full justify-between relative z-10">
            <div className='mt-[30px] sm:mt-[50px]'>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center sm:text-left">Custom Software</h2>
              <p className="text-gray-200 text-sm sm:text-base text-center sm:text-left">
                Tailored software solutions that streamline workflows, improve efficiency, and scale with your business.
              </p>
            </div>
            <div className="mt-6">
              <button className="w-full py-2 bg-white text-purple-700 rounded-lg font-semibold hover:scale-105 transition">
                Explore Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-10 sm:gap-[100px] mt-[80px] sm:mt-[100px] px-4 sm:px-0">
       
        <div className="tilt-card w-[90%] sm:w-80 h-auto sm:h-96 bg-gradient-to-br from-purple-700 to-pink-500 rounded-2xl shadow-2xl relative cursor-pointer transition-all duration-300 ease-out hover:scale-105">
          <div className="p-6 flex flex-col h-full justify-between relative z-10">
            <div className='mt-[30px] sm:mt-[50px]'>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center sm:text-left">Digital Marketing</h2>
              <p className="text-gray-200 text-sm sm:text-base text-center sm:text-left">
                Build your online presence with effective, data-driven strategies for growth and measurable results.
              </p>
            </div>
            <div className="mt-6">
              <button className="w-full py-2 bg-white text-purple-700 rounded-lg font-semibold hover:scale-105 transition">
                Explore Now
              </button>
            </div>
          </div>
        </div>

       
        <div className="tilt-card w-[90%] sm:w-80 h-auto sm:h-96 bg-gradient-to-br from-purple-700 to-pink-500 rounded-2xl shadow-2xl relative cursor-pointer transition-all duration-300 ease-out hover:scale-105">
          <div className="p-6 flex flex-col h-full justify-between relative z-10">
            <div className='mt-[30px] sm:mt-[50px]'>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center sm:text-left">WordPress Development</h2>
              <p className="text-gray-200 text-sm sm:text-base text-center sm:text-left">
                Create stunning, fast, and SEO-friendly WordPress websites for your business or brand.
              </p>
            </div>
            <div className="mt-6">
              <button className="w-full py-2 bg-white text-purple-700 rounded-lg font-semibold hover:scale-105 transition">
                Explore Now
              </button>
            </div>
          </div>
        </div>

       
        <div className="tilt-card w-[90%] sm:w-80 h-auto sm:h-96 bg-gradient-to-br from-purple-700 to-pink-500 rounded-2xl shadow-2xl relative cursor-pointer transition-all duration-300 ease-out hover:scale-105">
          <div className="p-6 flex flex-col h-full justify-between relative z-10">
            <div className='mt-[30px] sm:mt-[50px]'>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 text-center sm:text-left">UI/UX Development</h2>
              <p className="text-gray-200 text-sm sm:text-base text-center sm:text-left">
                Design user experiences that attract and retain customers through intuitive, visually stunning interfaces.
              </p>
            </div>
            <div className="mt-6">
              <button className="w-full py-2 bg-white text-purple-700 rounded-lg font-semibold hover:scale-105 transition">
                Explore Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Services
