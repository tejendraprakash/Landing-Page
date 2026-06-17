import React, {useState} from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed w-full z-40 backdrop-blur-sm border-b border-white/40">
      <nav className="max-w-7xl mx-auto flex items-center justify-between p-4 lg:p-6">
        <div className="flex items-center gap-4">
          <a href="#" className="text-2xl font-bold text-primary">StudyHub</a>
        </div>

        <ul className={`hidden md:flex items-center gap-8 text-gray-700`}>
          <li><a href="#" className="hover:text-primary transition">Home</a></li>
          <li><a href="#features" className="hover:text-primary transition">Features</a></li>
          <li><a href="#about" className="hover:text-primary transition">About</a></li>
          <li><a href="#cta" className="hover:text-primary transition">Contact</a></li>
        </ul>

        <div className="md:hidden">
          <button aria-label="Toggle menu" onClick={()=>setOpen(!open)} className="p-2 rounded-md text-gray-700 hover:bg-gray-100 transition">
            {open ? <FiX size={24}/> : <FiMenu size={24}/>}            
          </button>
        </div>

      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white/60 backdrop-blur-sm border-t border-white/40">
          <ul className="flex flex-col gap-4 p-4">
            <li><a href="#" onClick={()=>setOpen(false)} className="block py-2 px-3 rounded hover:bg-gray-100">Home</a></li>
            <li><a href="#features" onClick={()=>setOpen(false)} className="block py-2 px-3 rounded hover:bg-gray-100">Features</a></li>
            <li><a href="#about" onClick={()=>setOpen(false)} className="block py-2 px-3 rounded hover:bg-gray-100">About</a></li>
            <li><a href="#cta" onClick={()=>setOpen(false)} className="block py-2 px-3 rounded hover:bg-gray-100">Contact</a></li>
          </ul>
        </div>
      )}
    </header>
  )
}
