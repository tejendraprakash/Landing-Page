import React from 'react'

export default function About(){
  return (
    <section className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">About StudyHub</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-gray-600">StudyHub is a student-first learning platform designed to make education accessible and effective. We combine expert instruction with practical projects to help learners reach their goals.</p>
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="text-2xl font-bold text-primary">10,000+</div>
              <div className="text-sm text-gray-500">Students</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="text-2xl font-bold text-primary">500+</div>
              <div className="text-sm text-gray-500">Courses</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow text-center">
              <div className="text-2xl font-bold text-primary">100+</div>
              <div className="text-sm text-gray-500">Mentors</div>
            </div>
          </div>
        </div>

        <div>
          <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="students collaborating" className="rounded-lg shadow-md w-full object-cover h-64 sm:h-80"/>
        </div>
      </div>
    </section>
  )
}
