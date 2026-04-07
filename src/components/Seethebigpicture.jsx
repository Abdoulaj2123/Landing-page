import podiumImg from "/Features carousel v1.png"

export default function BigPicture() {
  return (
    <section className="w-full bg-white py-20 md:py-28 ">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0">

        {/* LEFT SIDE */}
        <div className="px-6 md:px-12">

          {/* Top Divider */}
          <div className="border-t border-black/10 pt-6 mb-6"></div>

          <h2
            className="text-[clamp(2.5rem,5vw,4rem)] mb-6"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
          >
            See the Big Picture
          </h2>

          <p className="text-gray-600 mb-10 max-w-lg">
            Area turns your data into clear, vibrant visuals that show you
            exactly what's happening in each region.
          </p>

          {/* LIST */}
          <div className="space-y-6">

            <div className="flex gap-4 md:gap-6 border-t border-black/10 pt-6">
              <span className="text-gray-400 font-medium">01</span>
              <p>Spot Trends in Seconds: No more digging through numbers.</p>
            </div>

            <div className="flex gap-4 md:gap-6 border-t border-black/10 pt-6">
              <span className="text-gray-400 font-medium">02</span>
              <p>Get Everyone on the Same Page: Share easy-to-understand reports with your team.</p>
            </div>

            <div className="flex gap-4 md:gap-6 border-t border-black/10 pt-6">
              <span className="text-gray-400 font-medium">03</span>
              <p>Make Presentations Pop: Interactive maps and dashboards keep your audience engaged.</p>
            </div>

            <div className="flex gap-4 md:gap-6 border-t border-black/10 pt-6">
              <span className="text-gray-400 font-medium">04</span>
              <p>Your Global Snapshot: Get a quick, clear overview of your entire operation.</p>
            </div>

          </div>

          {/* BUTTON */}
          <button className="bg-[#c7d5a4] px-8 py-3 rounded-full font-medium hover:opacity-90 transition mt-12">
            Discover More
          </button>

        </div>


        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center px-6 md:px-12 mt-10 lg:mt-0">
          <img
            src={podiumImg}
            alt="Podium"
            className="w-full max-w-md lg:max-w-lg h-auto"
          />
        </div>

      </div>

    </section>
  )
}