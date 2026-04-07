import hitwo from '/hitwo.png'

export default function Mapyoursuccess() {
  const steps = [
    {
      number: "01",
      title: "Get Started",
      description: "With our intuitive setup, you're up and running in minutes.",
    },
    {
      number: "02",
      title: "Customize and Configure",
      description: "Adapt Area to your specific requirements and preferences.",
    },
    {
      number: "03",
      title: "Grow Your Business",
      description: "Make informed decisions to exceed your goals.",
    },
  ]

  return (
    <section className="w-full bg-white px-6 md:px-10 py-16 md:py-20">

      {/* Top divider */}
      <div className="border-t border-black/10 mb-12 md:mb-20"></div>

      {/* Heading row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
        
        <h2
          className="text-[clamp(2rem,5vw,3.5rem)] text-black"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Map Your Success
        </h2>

        <button className="bg-[#c7d5a4] px-6 md:px-8 py-3 rounded-full font-medium hover:opacity-90 transition w-full md:w-auto">
          Discover More
        </button>

      </div>

      {/* Divider */}
      <div className="border-t border-black/10 mt-10 md:mt-16 mb-10 md:mb-16"></div>

      {/* Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
        {steps.map((step, i) => (
          <div key={i} className="flex flex-col">

            <span
              className="text-[clamp(3rem,10vw,6rem)] font-light leading-none text-gray-400 mb-8 md:mb-12"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              {step.number}
            </span>

            <h3 className="text-base font-semibold text-black mb-3">
              {step.title}
            </h3>

            <p className="text-sm text-gray-500 leading-relaxed">
              {step.description}
            </p>

          </div>
        ))}
      </div>

      {/* Image */}
      <div className="mt-16 md:mt-24">
        <img
          src={hitwo}
          alt="mapyoursuccessimg"
          className="w-full h-auto rounded-2xl"
        />
      </div>

    </section>
  )
}