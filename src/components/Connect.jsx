export default function Connect() {
  return (
    <section className="w-full bg-white px-6 md:px-10 py-20 md:py-24">

      {/* Top divider */}
      <div className="border-t border-black/10 mb-12 md:mb-20"></div>

      <div className="max-w-3xl mx-auto text-center">

        {/* Heading */}
        <h2
          className="text-[clamp(2.5rem,5vw,4rem)] mb-6 md:mb-8"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          Connect with us
        </h2>

        {/* Text */}
        <p className="text-gray-600 max-w-xl mx-auto mb-8 md:mb-10">
          Schedule a quick call to learn how Area can turn your regional data into a powerful advantage.
        </p>

        {/* Button */}
        <button className="w-full md:w-auto bg-[#4b5320] hover:bg-[#3b4a24] text-white text-sm font-medium px-8 py-4 md:py-5 rounded-full transition-colors duration-200">
          Learn More
        </button>

      </div>

      {/* Bottom divider */}
      <div className="border-t border-black/10 mt-12 md:mt-20"></div>

    </section>
  )
}