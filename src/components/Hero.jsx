import React from 'react'
import { FiPlay } from 'react-icons/fi'

export default function Hero(){
  return (
    <section className="pt-28">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-6 lg:px-24">
        <div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">Learn Smarter, Grow Faster</h1>
          <p className="mt-6 text-lg text-gray-600 max-w-xl">StudyHub helps students unlock their potential with expert mentors, flexible courses, and career support. Learn at your pace, anytime.</p>

          <div className="mt-8 flex gap-4 flex-wrap">
            <a href="#cta" className="btn-primary inline-flex items-center gap-2">Get Started</a>
            <a href="#features" className="inline-flex items-center gap-2 px-5 py-2 rounded-lg border border-gray-200 hover:bg-gray-100 transition">Explore Courses</a>
          </div>

          <div className="mt-8 flex items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center justify-center shadow"> 
                <FiPlay />
              </div>
              <div>
                <div className="font-semibold">Interactive lessons</div>
                <div className="text-xs">Hands-on projects and quizzes</div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          {/* Simple SVG illustration as placeholder */}
          <div className="w-full max-w-md">
            <svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
              <defs>
                <linearGradient id="g1" x1="0" x2="1">
                  <stop offset="0%" stopColor="#6C5CE7" />
                  <stop offset="100%" stopColor="#00B0FF" />
                </linearGradient>
              </defs>
              <rect rx="20" width="100%" height="100%" fill="url(#g1)" opacity="0.12" />
              <g fill="#fff" opacity="0.9">
                <circle cx="120" cy="120" r="36" />
                <rect x="180" y="80" width="260" height="180" rx="12" />
                <rect x="200" y="110" width="220" height="16" rx="8" />
                <rect x="200" y="140" width="180" height="12" rx="6" />
                <circle cx="420" cy="300" r="28" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
