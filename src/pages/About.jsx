import React from 'react'

function About() {
  return (
    <div className='min-h-screen flex flex-col justify-center items-center p-10 bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50'>
      <h1 className='text-5xl font-bold mb-8 bg-gradient-to-r from-[#f5795a] to-[#0206e8] bg-clip-text text-transparent'>About A²I</h1>
      <div className='max-w-3xl space-y-6'>
        <div className='bg-white p-8 rounded-3xl shadow-xl border-4 border-blue-200'>
          <p className='text-2xl font-semibold text-gray-800'>🚀 A²I is an AI-powered website builder that transforms your ideas into fully functional webpages in seconds.</p>
        </div>
        <div className='bg-white p-8 rounded-3xl shadow-xl border-4 border-purple-200'>
          <p className='text-xl text-gray-700'>✨ Simply describe what you want, and our AI will generate clean, responsive HTML, CSS, and JavaScript code instantly.</p>
        </div>
        <div className='bg-white p-8 rounded-3xl shadow-xl border-4 border-pink-200'>
          <p className='text-xl text-gray-700'>💻 Built with React, Tailwind CSS, and powered by Puter AI.</p>
        </div>
      </div>
    </div>
  )
}

export default About