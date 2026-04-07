import union from '/Union.png'

export default function Footer() {
  return (
    <section className="w-full bg-white px-6 md:px-10 py-12 md:py-16">

      <div className="max-w-6xl mx-auto">

        {/* Footer Navigation */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 mb-12 md:mb-20 text-sm font-medium">

          <a href="#" className="hover:opacity-70 transition">Benefits</a>
          <a href="#" className="hover:opacity-70 transition">Specifications</a>
          <a href="#" className="hover:opacity-70 transition">How-to</a>

        </div>


        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

          {/* Left */}
          <div className="flex items-center gap-4">
            <img src={union} alt="Area logo" className="w-8 md:w-10" />

            <p className="text-sm text-[#7b8b54]">
              © Area. 2025
            </p>
          </div>

          {/* Right */}
          <p className="text-sm text-[#7b8b54]">
            All Rights Reserved
          </p>

        </div>

      </div>

    </section>
  )
}