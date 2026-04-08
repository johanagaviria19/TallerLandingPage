import Image from "next/image"

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-[#C25B6A] via-[#A64452] to-[#8B2D3B] text-primary-foreground py-8 px-4 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-[#D4848F]/30 rounded-full blur-xl" />
      <div className="absolute bottom-10 right-20 w-32 h-32 bg-[#D4848F]/20 rounded-full blur-2xl" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-[#F5D6DA]/20 rounded-full blur-lg" />

      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Main cake image */}
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-[#F5D6DA]/30 shadow-2xl">
              <Image
                src="/images/hero-cake.jpg"
                alt="Decadent Chocolate Cake"
                width={320}
                height={320}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text content */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              DECADENT
              <br />
              CHOCOLATE
              <br />
              BLISS!
            </h1>
            <p className="mt-4 text-lg md:text-xl opacity-90">
              Satisfy Your Sweet Cravings
            </p>
            <div className="mt-6 inline-block bg-[#5C1A24] rounded-lg px-6 py-3">
              <p className="text-sm">Special Offer!</p>
              <p className="text-2xl font-bold">SAVE 20%</p>
            </div>
          </div>

          {/* Side images */}
          <div className="hidden lg:flex flex-col gap-4">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#F5D6DA]/30 shadow-xl">
              <Image
                src="/images/chocolate-slice.jpg"
                alt="Chocolate Cake Slice"
                width={128}
                height={128}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#F5D6DA]/30 shadow-xl ml-8">
              <Image
                src="/images/chocolate-dessert.jpg"
                alt="Chocolate Dessert"
                width={112}
                height={112}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
