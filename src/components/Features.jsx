import React from 'react'
import { FiUser, FiClock, FiBriefcase } from 'react-icons/fi'

const features = [
  {
    icon: <FiUser size={28} className="text-primary" />,
    title: 'Expert Mentors',
    desc: 'Learn from industry experts with hands-on guidance.'
  },
  {
    icon: <FiClock size={28} className="text-primary" />,
    title: 'Flexible Learning',
    desc: 'Self-paced courses that fit your schedule.'
  },
  {
    icon: <FiBriefcase size={28} className="text-primary" />,
    title: 'Career Support',
    desc: 'Interview prep, resume reviews, and job placement.'
  }
]

export default function Features(){
  return (
    <section>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Features</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx)=> (
            <article key={idx} className="card-hover">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-r from-primary to-secondary text-white rounded-lg">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{f.title}</h3>
                  <p className="text-gray-600 mt-2 text-sm">{f.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
