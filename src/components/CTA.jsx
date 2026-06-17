import React from 'react'

export default function CTA(){
  return (
    <section className="rounded-xl p-8 bg-gradient-to-r from-primary to-secondary text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-bold">Start Your Learning Journey Today</h3>
          <p className="mt-2 text-sm opacity-90">Join thousands of learners and accelerate your career with expert-led courses and real projects.</p>
        </div>
        <div>
          <a href="#" className="inline-block bg-white text-primary px-6 py-3 rounded-lg font-semibold shadow hover:scale-105 transition">Join Now</a>
        </div>
      </div>
    </section>
  )
}
