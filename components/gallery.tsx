import Image from "next/image"

const galleryItems = [
  {
    id: 1,
    image: "/images/wedding-cake.jpg",
    label: "Royal Elegance",
    span: "col-span-1 row-span-2",
  },
  {
    id: 2,
    image: "/images/chocolate-slice.jpg",
    label: "Romantic",
    span: "col-span-1 row-span-1",
  },
  {
    id: 3,
    image: "/images/truffle-cake.jpg",
    label: "With the best ingredients, everything tastes better",
    span: "col-span-1 row-span-1",
  },
  {
    id: 4,
    image: "/images/chocolate-dessert.jpg",
    label: "Chocolate Collection",
    span: "col-span-1 row-span-1",
  },
  {
    id: 5,
    image: "/images/bakery-interior.jpg",
    label: "Fresh baked",
    span: "col-span-1 row-span-1",
  },
  {
    id: 6,
    image: "/images/hero-cake.jpg",
    label: "Celebrations & Certifications",
    span: "col-span-1 row-span-1",
  },
]

export function Gallery() {
  return (
    <section className="bg-card py-8 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[180px]">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${item.span}`}
            >
              <Image
                src={item.image}
                alt={item.label}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white text-sm font-medium line-clamp-2">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
