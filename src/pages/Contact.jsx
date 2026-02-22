import React from 'react'

function Contact() {
  return (
    <div className='min-h-screen flex flex-col justify-center items-center p-10 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'>
      <h1 className='text-5xl font-bold mb-8 bg-gradient-to-r from-[#f5795a] to-[#0206e8] bg-clip-text text-transparent'>Contact Us</h1>
      <div className='max-w-2xl w-full space-y-6'>
        <div className='bg-white p-8 rounded-3xl shadow-xl border-4 border-blue-300 hover:border-blue-500 transition-all duration-300 hover:scale-105'>
          <p className='text-3xl font-bold text-center mb-6 text-gray-800'>Get in touch with us!</p>
          <div className='space-y-4 text-xl'>
            <div className='bg-gradient-to-r from-red-100 to-pink-100 p-4 rounded-2xl'>
              <p className='font-semibold'>📧 Email: akg101552@gmail.com</p>
            </div>
            <div className='bg-gradient-to-r from-blue-100 to-cyan-100 p-4 rounded-2xl'>
              <p className='font-semibold'>📱 Phone: +91 9630853908</p>
            </div>
            <div className='bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded-2xl'>
              <p className='font-semibold'>🌐 Website: www.ashishA²I.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact