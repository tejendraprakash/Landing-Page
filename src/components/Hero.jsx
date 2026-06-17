function Hero() {
  return (
    <section
      id="home"
      className="w-full bg-gradient-to-b from-blue-50 to-white py-20 md:py-32"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Learn Smarter, Grow Faster
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
            Join thousands of students and access high-quality courses anytime, anywhere.
          </p>

          {/* CTA Button */}
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105 shadow-lg">
            Get Started
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
