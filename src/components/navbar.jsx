import React from 'react';
import 'tailwindcss'
export default function Navbar() {
  return (
    <nav className="bg-[#4840BB] text-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <img className="h-8 w-auto" src="/logo.svg" alt="Logo" />
            </div>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <a href="#" className="text-white inline-flex items-center px-1 pt-1 text-sm font-medium">
                Cash
              </a>
              <a href="#" className="text-white-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 text-sm font-medium">
                Bonds
              </a>
              <a href="#" className="text-white-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 text-sm font-medium">
                Stocks
              </a>
              <a href="#" className="text-white-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 text-sm font-medium">
                Borrow
              </a>
              <a href="#" className="text-white-500 hover:text-gray-700 inline-flex items-center px-1 pt-1 text-sm font-medium">
                Learn
              </a>
            </div>
          </div>
          <div className="flex items-center">
            <div className="hidden sm:ml-6 sm:flex sm:items-center">
              <button className="text-sm font-medium text-white-500 hover:text-gray-700">
                Log in
              </button>
              <a href="#" className="ml-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                Get started
              </a>
            </div>
            <div className="-mr-2 flex items-center sm:hidden">
              {/* Mobile menu button */}
              <button type="button" className="bg-white inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100">
                <span className="sr-only">Open main menu</span>
                {/* Menu icon */}
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu, show/hide based on menu state */}
      <div className="sm:hidden">
        <div className="pt-2 pb-3 space-y-1">
          <a href="#" className="block pl-3 pr-4 py-2 text-base font-medium text-blue-600 bg-blue-50">
            Cash
          </a>
          <a href="#" className="block pl-3 pr-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">
            Bonds
          </a>
          <a href="#" className="block pl-3 pr-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">
            Stocks
          </a>
          <a href="#" className="block pl-3 pr-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">
            Borrow
          </a>
          <a href="#" className="block pl-3 pr-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50">
            Learn
          </a>
        </div>
      </div>
    </nav>
);
}
