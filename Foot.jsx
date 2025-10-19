
import React from 'react'

const Foot = () => {
  return (
    <>
      <footer className="bg-white text-gray-800 border-t border-gray-200 py-10 px-6 sm:px-10 md:px-16 mt-[100px]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center md:text-left">

         
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-2">Zora Networks</h2>
            <p className="text-lg md:text-2xl mb-4">
              Launch your business online with a professional website, tailored to fit your budget.
            </p>
            <div className="flex justify-center md:justify-start space-x-3">
              <a href="#" className="bg-gray-900 text-white p-2 rounded-full hover:bg-blue-600">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#" className="bg-gray-900 text-white p-2 rounded-full hover:bg-pink-500">
                <i className="fa-brands fa-instagram"></i>
              </a>
              <a href="#" className="bg-gray-900 text-white p-2 rounded-full hover:bg-blue-500">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="#" className="bg-gray-900 text-white p-2 rounded-full hover:bg-green-500">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
            </div>
          </div>

          
          <div>
            <h3 className="font-semibold mb-3 text-3xl md:text-4xl">Pages</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-600 text-lg md:text-2xl">Homepage</a></li>
              <li><a href="#" className="hover:text-blue-600 text-lg md:text-2xl">About</a></li>
              <li><a href="#" className="hover:text-blue-600 text-lg md:text-2xl">Services</a></li>
            </ul>
          </div>

        
          <div>
            <h3 className="font-semibold mb-3 text-3xl md:text-4xl">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-600 text-lg md:text-2xl">Career</a></li>
              <li><a href="#" className="hover:text-blue-600 text-lg md:text-2xl">Contact</a></li>
            </ul>
          </div>

         
          <div>
            <h3 className="font-semibold mb-3 text-3xl md:text-4xl">Follow Us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-600 text-lg md:text-2xl">Facebook</a></li>
              <li><a href="#" className="hover:text-blue-600 text-lg md:text-2xl">Instagram</a></li>
              <li><a href="#" className="hover:text-blue-600 text-lg md:text-2xl">WhatsApp</a></li>
              <li><a href="#" className="hover:text-blue-600 text-lg md:text-2xl">LinkedIn</a></li>
            </ul>

            <div className="mt-5">
              <div className="flex border border-gray-400 rounded-full overflow-hidden max-w-sm mx-auto md:mx-0">
                <input
                  type="email"
                  placeholder="EMAIL"
                  className="flex-1 px-4 py-2 text-sm outline-none"
                />
                <button className="bg-gray-900 text-white px-5 py-2 text-sm hover:bg-blue-700">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>
        </div>

        
        <div className="border-t border-gray-200 mt-10 pt-6 text-center text-sm">
          <p>©2025 Zora Networks &nbsp;
            <span className="font-bold">Prashanth</span> | All Rights Reserved
          </p>
        </div>
      </footer>
    </>
  )
}

export default Foot
