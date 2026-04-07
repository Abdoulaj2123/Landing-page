import testimonialImg from "/wca.png"

export default function Whychoosearea() {
  return (
    <section className="w-full bg-white px-6 md:px-10 py-20 md:py-24">
      <div className="border-t border-black/10 mb-16"></div>
      
       <div className="max-w-4xl mx-auto text-center px-6">

          {/* Section Label */}

        <p className="text-sm text-[#596b2b] mb-6 tracking-wide">
          Specs
        </p>

        {/* Heading */}
        <h2
          className="text-[clamp(2.5rem,5vw,4rem)] mb-6"
          style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
        >
          Why Choose Area?
        </h2>

        {/* Paragraph */}
        <p className="text-gray-600 max-w-3xl mx-auto mb-10">
          You need a solution that keeps up. That’s why we developed Area.
          A developer-friendly approach to streamline your business.
        </p>

        {/* Button */}
        <button className="bg-[#c7d5a4] px-8 py-3 rounded-full font-medium hover:opacity-90 transition cursor-pointer">
          Discover More
        </button>

      </div>
        <div className="w-full border border-gray-200 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-3 max-w-6xl mx-auto mt-16">
        {/* Area Column */}
        <div className="group flex-1 flex flex-col border-r border-gray-200 cursor-default hover:bg-gray-100 hover:shadow-sm transition">
          <div className="px-10 py-8 flex items-center justify-center border-b border-gray-200 ">
            <span className="text-2xl text-gray-400 group-hover:text-black group-hover:font-bold transition-all duration-200" style={{ fontFamily: 'Georgia, serif' }}>Area</span>
          </div>
          {[
            { check: true,  text: "Ultra-fast browsing" },
            { check: true,  text: "Advanced AI insights" },
            { check: true,  text: "Seamless integration" },
            { check: true,  text: "Advanced AI insights" },
            { check: true,  text: "Ultra-fast browsing" },
            { check: true,  text: "Full UTF-8 support" },
          ].map((f, i) => (
            <div key={i} className="px-10 py-7 flex items-center gap-3 border-b border-gray-200 last:border-b-0 hover:bg-gray-100 hover:shadow-sm transition">
              <span className="text-sm text-gray-400 group-hover:text-black transition-colors duration-200 ">{f.check ? "✓" : "✗"}</span>
              <span className="text-sm font-mono text-gray-400 group-hover:text-black transition-colors duration-200">{f.text}</span>
            </div>
          ))}
        </div>
 
        {/* WebSurge Column */}
        <div className="group flex-1 flex flex-col border-r border-gray-200 cursor-default hover:bg-gray-100 hover:shadow-sm transition">
          <div className="px-10 py-8 flex items-center justify-center border-b border-gray-200">
            <span className="text-2xl text-gray-400 group-hover:text-black group-hover:font-bold transition-all duration-200" style={{ fontFamily: 'Georgia, serif' }}>WebSurge</span>
          </div>
          {[
            { check: true,  text: "Fast browsing" },
            { check: true,  text: "Basic AI recommendations" },
            { check: true,  text: "Restricts customization" },
            { check: false, text: "Basic AI insights" },
            { check: true,  text: "Fast browsing" },
            { check: false, text: "Potential display errors" },
          ].map((f, i) => (
            <div key={i} className="px-10 py-7 flex items-center gap-3 border-b border-gray-200 last:border-b-0">
              <span className="text-sm text-gray-400 group-hover:text-black transition-colors duration-200">{f.check ? "✓" : "✗"}</span>
              <span className="text-sm font-mono text-gray-400 group-hover:text-black transition-colors duration-200">{f.text}</span>
            </div>
          ))}
        </div>
 
        {/* HyperView Column */}
        <div className="group flex-1 flex flex-col cursor-default hover:bg-gray-100 hover:shadow-sm transition">
          <div className="px-10 py-8 flex items-center justify-center border-b border-gray-200">
            <span className="text-2xl text-gray-400 group-hover:text-black group-hover:font-bold transition-all duration-200" style={{ fontFamily: 'Georgia, serif' }}>HyperView</span>
          </div>
          {[
            { check: false, text: "Moderate speeds" },
            { check: false, text: "No AI assistance" },
            { check: false, text: "Steep learning curve" },
            { check: false, text: "No AI assistance" },
            { check: false, text: "Moderate speeds" },
            { check: false, text: "Partial UTF-8 support" },
          ].map((f, i) => (
            <div key={i} className="px-10 py-7 flex items-center gap-3 border-b border-gray-200 last:border-b-0">
              <span className="text-sm text-gray-400 group-hover:text-black transition-colors duration-200">{f.check ? "✓" : "✗"}</span>
              <span className="text-sm font-mono text-gray-400 group-hover:text-black transition-colors duration-200">{f.text}</span>
            </div>
          ))}
        </div>

        </div>

{/* Testimonial */}
      <div className="flex flex-col lg:flex-row w-full mt-16 md:mt-24 gap-10">
 
        {/* Left - Image */}
        <div className="w-full lg:w-1/2">
          <img
              src={testimonialImg}
              alt="Testimonial"
              className="w-full h-[300px] md:h-[400px] lg:h-full object-cover rounded-3xl"
            />
        </div>
 
        {/* Right - Quote */}
        <div className="flex flex-col justify-center w-full lg:w-1/2 px-6 md:px-12 py-10 md:py-16 bg-white">
          <blockquote
            className="text-[clamp(1.5rem,3vw,2.5rem)] leading-snug text-black mb-12"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            "I was skeptical, but Area has completely transformed the way I manage my business. The data visualizations are so clear and intuitive, and the platform is so easy to use. I can't imagine running my company without it."
          </blockquote>
          <div>
            <p className="text-base font-medium text-black mb-1">John Smith</p>
            <p className="text-sm font-mono text-[#7a8c4a]">Head of Data</p>
          </div>
        </div>
 
      </div>



       </section>
  )
}
