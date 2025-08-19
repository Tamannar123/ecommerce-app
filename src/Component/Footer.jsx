import React from 'react';
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-slate-900 shadow-md">
    
      <div className="container mx-auto px-4">
        <div className="min-h-16">
          <div className="flex justify-between items-center flex-col md:flex-row py-10">
            <h2 className="text-4xl font-bold text-white">
              Subscribe Our Newsletter
            </h2>
            <form className="md:w-1/3 w-full mt-8 md:mt-0 relative">
              <input
                type="text"
                placeholder="Enter Your Email"
                className="bg-indigo-50 py-4 px-4 rounded shadow-md w-full"
              />
              <button
                className=" py-3 px-4 rounded-full absolute right-3 top-1"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>

   
      <div className="bg-slate-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            
            <div>
              <h1 className="text-xl font-bold tracking-wide">Audiophile</h1>
              <p className="mt-2 text-sm text-gray-300">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis assumenda odit ex dignissimos tempore eos?
              </p>
              <div className="flex items-center gap-4 mt-5">
                <Facebook size={40} className="bg-white text-black rounded-md p-2" />
                <Twitter size={40} className="bg-white text-black rounded-md p-2" />
                <Youtube size={40} className="bg-white text-black rounded-md p-2" />
                <Instagram size={40} className="bg-white text-black rounded-md p-2" />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold my-4">Pages</h2>
              <ul className="space-y-2">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/faqs">FAQs</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>

            
            <div>
              <h2 className="text-2xl font-semibold my-4">Category</h2>
              <ul className="space-y-2">
                <li><Link to="/">Guitar</Link></li>
                <li><Link to="/">Gaming Chair</Link></li>
                <li><Link to="/">violin</Link></li>
                <li><Link to="/">Music</Link></li>
              </ul>
            </div>

            
            <div>
              <h2 className="text-2xl font-semibold my-4">Contact</h2>
              <p>70 Washington Square South, New York, NY 10012, United States</p>
              <p>+7018 117 615</p>
              <p>+7876 212 498</p>
            </div>
          </div>
        </div>
      </div>
      <div className ="container mx-auto text-center py-4 text-white">
        <p> Copyright &copy; 2025 OnlineITtuts</p>
      </div>
    </footer>
  );
}

export default Footer;
