import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className="pt-10 px-4 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden" id="Footer">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-start gap-10"> 
        
        {/* Left Section - Logo & About */}
        <div className="w-full md:w-1/3 mb-8 md:mb-0">
          <img src={assets.logo_dark} alt="logo" className="mb-4" />
          <p className="text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
            Placeat esse voluptates cupiditate magnam ut error at, quam facere saepe!
          </p>
        </div>

        {/* Middle Section - Company Links */}
        <div className="w-full md:w-1/5 mb-8 md:mb-0">
          <h3 className="text-white text-lg font-bold mb-4">Company</h3>
          <ul className="flex flex-col gap-2 text-gray-400">
            <li><a href="#Header" className="hover:text-white">Home</a></li>
            <li><a href="#About" className="hover:text-white">About</a></li>
            <li><a href="#Contact" className="hover:text-white">Contact Us</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Right Section - Newsletter */}
        <div className="w-full md:w-1/3">
          <h3 className="text-white text-lg font-bold mb-4">Subscribe to our newsletter</h3>
          <p className="text-gray-400 mb-4">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-md bg-gray-800 text-white focus:outline-none flex-1"
            />
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-gray-700 py-4 mt-10 text-center text-gray-500">
        <p>
  Copyright &copy; {new Date().getFullYear()} Raviraj Somavat. All Rights Reserved.
      </p>
      </div>
    </footer>
  )
}

export default Footer
