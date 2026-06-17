function Features() {
  const features = [
    {
      id: 1,
      title: 'Expert Mentors',
      description:
        'Learn from industry experts with years of experience. Get guidance and support on your learning journey.',
    },
    {
      id: 2,
      title: 'Flexible Learning',
      description:
        'Study at your own pace, anytime and anywhere. Balance your education with your daily responsibilities.',
    },
    {
      id: 3,
      title: 'Career Support',
      description:
        'Get career guidance, resume reviews, and interview preparation to land your dream job.',
    },
  ]

  return (
    <section
      id="features"
      className="w-full bg-white py-20 md:py-32"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose StudyHub?
          </h2>
          <p className="text-lg text-gray-600">
            Discover the features that make us the best learning platform
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-gray-50 p-8 rounded-lg shadow-md hover:shadow-xl transition duration-300 transform hover:scale-105 border border-gray-100"
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg mb-6">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
