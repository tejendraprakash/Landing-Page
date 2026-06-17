import React from 'react'
import { FiTwitter, FiFacebook, FiGithub } from 'react-icons/fi'

export default function Footer(){
  const year = new Date().getFullYear()
  return (
    <footer className="mt-12 border-t border-gray-200 bg-white py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-24 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div>
          <div className="text-2xl font-bold text-primary">StudyHub</div>
          <div className="text-sm text-gray-600 mt-2">Helping students learn and grow.</div>
        </div>

        <div className="flex gap-6">
          <div className="flex flex-col">
            <a href="#" className="text-sm hover:text-primary transition">Home</a>
            <a href="#features" className="text-sm hover:text-primary transition">Features</a>
            <a href="#about" className="text-sm hover:text-primary transition">About</a>
          </div>

          <div className="flex items-center gap-3">
            <a href="#" aria-label="Twitter" className="p-2 rounded hover:bg-gray-100 transition"><FiTwitter/></a>
            <a href="#" aria-label="Facebook" className="p-2 rounded hover:bg-gray-100 transition"><FiFacebook/></a>
            <a href="#" aria-label="GitHub" className="p-2 rounded hover:bg-gray-100 transition"><FiGithub/></a>
          </div>
        </div>

        <div className="text-sm text-gray-500">© {year} StudyHub. All rights reserved.</div>
      </div>
    </footer>
  )
}
