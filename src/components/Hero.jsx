import dashboardImg from '/ds.png'
import trustedLogosImg from '/tl.png'

export default function Hero() {
  return (
    <section className="w-full bg-white">

      {/* Headline */}
      <div className="px-6 md:px-10 pt-16 md:pt-20 pb-12 md:pb-20 text-center">
    <h1
    className="text-[clamp(2.5rem,8vw,6rem)] leading-none tracking-tight text-black"
    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
    >
    Browse everything.
   </h1>
      </div>

     <div className="relative flex justify-center mt-16 px-6">


  <div className="absolute top-40 w-2000 flex justify-between max-w-[1300px]">

    <div className="hidden lg:block w-2000 h-[340px] bg-[#8f9d6a] rounded-3xl"></div>


  </div>

  <div className="relative z-10 max-w-[900px] w-full">
    <img
      src={dashboardImg}
      alt="Dashboard"
      className="w-full h-auto rounded-2xl"
    />
  </div>

</div>

      {/* Trusted By */}
      <div className="px-10 pt-12 pb-10">
        <p className="text-sm font-bold text-black mb-6">Trusted by:</p>
        <img
          src={trustedLogosImg}
          alt="Trusted by logos"
          className="w-full h-auto object-contain"
        />
      </div>

    </section>
  )
}
