import React from 'react';
import Navbar from './navbar';
import Footer from './footer';
import FAQSection from './faqSection';
import GoalsSection from './goalSection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero section */}
        <section className="bg-[#4840BB] text-white py-20 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
    
    {/* Left Content */}
    <div className="text-left">
      <h1 className="text-4xl font-bold sm:text-5xl">
        New clients earn
      </h1>
      <h1 className="text-8xl font-bold">4.40% APY</h1>
      <p className="mt-4 text-lg opacity-90">
        Boost your APY from 3.75% to 4.40% APY for 3 months when you open and fund a Cash Account. No fees, no strings, and surprisingly few asterisks.
      </p>
      

      <a
        href="#"
        className="mt-8 inline-flex items-center px-6 py-3 text-lg font-medium rounded-md bg-white text-[#4840BB] hover:bg-gray-100"
      >
        Start saving with $1
      </a>
      <p className="mt-4 opacity-90 text-[10px]">
        Track your savings, investments, and spending all in one place, anytime, anywhere.
      </p>
    </div>

    {/* Right Image */}
    <div className="flex justify-center">
              <div className='bg-white w-[80%] rounded-xl shadow-lg p-8 h-130'></div>
           </div>

  </div>
</section>


         <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 bg-white rounded-xl shadow-lg p-8">
            {/* Left content */}
            <div className="md:w-1/2 text-center md:text-left">
             <p className="mt-4 text-[#4840BB]">
                Cash Account
              </p>
              <h2 className="text-3xl font-bold text-[#4840BB]">Earn more interest on your cash</h2>
              <p className="mt-4 text-gray-600">
                Track your savings, investments, and spending all in one place, anytime, anywhere.
              </p>
              <div className="mt-4 space-x-4">
                <a href="#" className="text-[#4840BB] hover:text-blue-800 font-medium">Learn More</a>
                <a href="#" className="text-[#4840BB] hover:text-blue-800 font-medium">Try Demo</a>
              </div>
              <div className="mt-6 flex justify-center md:justify-start gap-4">
                <button className="px-6 py-3 bg-[#4840BB] text-white font-medium rounded-md hover:bg-blue-700">Sign Up</button>
                <button className="px-6 py-3 bg-white border border-blue-600 text-[#4840BB] font-medium rounded-md hover:bg-blue-50">Contact Support</button>
              </div>
            </div>
            {/* Right image */}
            <div className="md:w-1/2">
              <div className='bg-white rounded-xl shadow-lg p-8 h-100'></div>
            </div>
          </div>
        </section>
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-left gap-8 bg-white rounded-xl shadow-lg p-8">
            {/* Left content */}
            <div className="md:w-1/2 text-left md:text-left">
            <p className="mt-4 text-[#4840BB]">
                Automated Investing Account
              </p>
              <h2 className="text-3xl font-bold text-[#4840BB]">Invest confidently with our expert-built portfolios</h2>
              <p className="mt-4 text-gray-600">
                Set your financial goals and watch your savings and investments grow over time.
              </p>
              <div className="mt-4 space-x-4">
                <a href="#" className="text-[#4840BB] hover:text-blue-800 font-medium">Learn More</a>
                <a href="#" className="text-[#4840BB] hover:text-blue-800 font-medium">Get Started</a>
              </div>
              <div className="mt-6 flex justify-center md:justify-start gap-4">
                <button className="px-6 py-3 bg-[#4840BB] text-white font-medium rounded-md hover:bg-blue-700">Start Now</button>
                <button className="px-6 py-3 bg-white border border-[#4840BB] text-[#4840BB] font-medium rounded-md hover:bg-blue-50">Contact Advisor</button>
              </div>
            </div>
            {/* Right image */}
            <div className="md:w-1/2">
              <div className='bg-white rounded-xl shadow-lg p-8 h-100'></div>
            </div>
          </div>
        </section>
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 bg-white rounded-xl shadow-lg p-8">
            {/* Left content */}
            <div className="md:w-1/2 text-center md:text-left">
            <p className="mt-4 text-[#4840BB]">
               Wealthfront S&P 500 Direct
              </p>
              <h2 className="text-3xl font-bold text-[#4840BB]">Upgrade your S&P 500® investing and access tax savings</h2>
              <p className="mt-4 text-gray-600">
                Set your financial goals and watch your savings and investments grow over time.
              </p>
              <div className="mt-4 space-x-4">
                <a href="#" className="text-[#4840BB] hover:text-[#4840BB] font-medium">Learn More</a>
                <a href="#" className="text-[#4840BB] hover:text-[#4840BB] font-medium">Get Started</a>
              </div>
              <div className="mt-6 flex justify-center md:justify-start gap-4">
                <button className="px-6 py-3 bg-[#4840BB] text-white font-medium rounded-md hover:bg-blue-700">Start Now</button>
                <button className="px-6 py-3 bg-white border border-[#4840BB] text-[#4840BB] font-medium rounded-md hover:bg-blue-50">Contact Advisor</button>
              </div>
            </div>
            {/* Right image */}
            <div className="md:w-1/2">
              <div className='bg-white rounded-xl shadow-lg p-8 h-100'></div>
            </div>
          </div>
        </section>
        <GoalsSection />
        {/* You can add more content sections here */}
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}
