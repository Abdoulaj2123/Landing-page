import { FaChartLine, FaGlobe, FaUsers, FaSignal } from "react-icons/fa";
import hi from "/hi.png";
export default function Benefits() {
  return (
    
    <section className="w-full bg-white px-10 py-24">
      <div className="border-t border-black/10 mb-16"></div>
      {/* Section Label */}
      <p className="text-sm text-[#6c7a50] mb-6">
        Benefits
      </p>

      {/* Heading */}
      <h2
        className="text-5xl md:text-6xl font-semibold text-black mb-6"
        style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
      >
        We've cracked the code.
      </h2>

      {/* Subtitle */}
      <p className="text-gray-600 max-w-xl mb-20">
        Area provides real insights, without the data overload.
      </p>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16">

        {/* Feature 1 */}
        <div>
          <div className="pt-6 border-t border-black/10"></div>
          <FaSignal className="text-xl mb-4" />

          <h3 className="font-semibold mb-3">
            Amplify Insights
          </h3>

          <p className="text-gray-600 text-sm">
            Unlock data-driven decisions with comprehensive analytics,
            revealing key opportunities for strategic regional growth.
          </p>
        </div>

        {/* Feature 2 */}
        <div>
          <div className="pt-6 border-t border-black/10"></div>
          <FaGlobe className="text-xl mb-4" />

          <h3 className="font-semibold mb-3">
            Control Your Global Presence
          </h3>

          <p className="text-gray-600 text-sm">
            Manage and track satellite offices, ensuring consistent
            performance and streamlined operations everywhere.
          </p>
        </div>

        {/* Feature 3 */}
        <div>
          <div className="pt-6 border-t border-black/10"></div>
          <FaUsers className="text-xl mb-4" />

          <h3 className="font-semibold mb-3">
            Remove Language Barriers
          </h3>

          <p className="text-gray-600 text-sm">
            Adapt to diverse markets with built-in localization
            for clear communication and enhanced user experience.
          </p>
        </div>

        {/* Feature 4 */}
        <div>
          <div className="pt-6 border-t border-black/10"></div>
          <FaChartLine className="text-xl mb-4" />

          <h3 className="font-semibold mb-3">
            Visualize Growth
          </h3>

          <p className="text-gray-600 text-sm">
            Generate precise, visually compelling reports that
            illustrate your growth trajectories across all regions.
          </p>
        </div>

      </div>
    <div className="relative mt-30 w-full">
        <img
          src={hi}
          alt="benefitimg"
          className="w-full h-auto rounded-2xl"
        />
      </div>

    </section>
  );
}