
import React from 'react'

const Frequent = () => {
  return (
    <>
      <div className="flex flex-col min-h-screen items-center justify-center px-4 sm:px-8">
        <div className="mx-auto w-full max-w-2xl">
          <h1 className="mb-8 text-center text-2xl sm:text-3xl font-bold">
            Frequently Asked Questions
          </h1>

        
          <div className="mb-4 rounded-lg border bg-white w-full">
            <button className="flex w-full items-center justify-between px-4 sm:px-6 py-4 text-left focus:outline-none">
              <span className="text-lg md:text-2xl font-semibold">What is Tailwind CSS?</span>
              <span>+</span>
            </button>
            <div className="px-4 sm:px-6 pb-4">
              <p className="text-gray-600 text-base sm:text-xl">
                Tailwind CSS is a utility-first CSS framework for rapidly building custom user interfaces.
              </p>
            </div>
          </div>

          
          <div className="mb-4 rounded-lg border bg-white w-full">
            <button className="flex w-full items-center justify-between px-4 sm:px-6 py-4 text-left focus:outline-none">
              <span className="text-lg md:text-2xl font-semibold">What is Alpine.js?</span>
              <span>+</span>
            </button>
            <div className="px-4 sm:px-6 pb-4">
              <p className="text-gray-600 text-base sm:text-xl">
                Alpine.js is a minimal framework for composing behavior directly in your HTML.
              </p>
            </div>
          </div>

          
          <div className="mb-4 rounded-lg border bg-white w-full">
            <button className="flex w-full items-center justify-between px-4 sm:px-6 py-4 text-left focus:outline-none">
              <span className="text-lg md:text-2xl font-semibold">How do I use Tailwind with Alpine.js?</span>
              <span>+</span>
            </button>
            <div className="px-4 sm:px-6 pb-4">
              <p className="text-gray-600 text-base sm:text-xl">
                You can use Tailwind CSS for styling and Alpine.js for interactivity. They work seamlessly together to create lightweight, dynamic components.
              </p>
            </div>
          </div>
        </div>
      </div>

     
      <div className="flex justify-center items-center mt-[-200px] px-4 sm:px-0">
        <div className="relative inline-flex group">
          <div className="absolute transition-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-xl blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-tilt"></div>
          <a
            href="#"
            title="Get quote now"
            className="relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-gray-900 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
            role="button"
          >
            Chat to support
          </a>
        </div>
      </div>
    </>
  )
}

export default Frequent
