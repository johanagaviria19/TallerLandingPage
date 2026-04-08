import Image from "next/image"
import { Heart, Star, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

const products = [
  {
    id: 1,
    name: "Rich Chocolate Truffle Cake",
    price: 500,
    originalPrice: null,
    rating: 4.5,
    reviews: 506,
    image: "/images/truffle-cake.jpg",
    discount: "5% off on prepaid",
  },
  {
    id: 2,
    name: "Choco Chip Truffle Cake",
    price: 599,
    originalPrice: null,
    rating: 4.5,
    reviews: 306,
    image: "/images/choco-chip-cake.jpg",
    discount: "5% off on prepaid",
  },
  {
    id: 3,
    name: "Tropical Fruit N Almond Cake",
    price: 509,
    originalPrice: null,
    rating: 4.5,
    reviews: 108,
    image: "/images/tropical-cake.jpg",
    discount: "5% off on prepaid",
  },
  {
    id: 4,
    name: "Rich Butterscotch Crunch Cake",
    price: 399,
    originalPrice: null,
    rating: 4.0,
    reviews: 308,
    image: "/images/butterscotch-cake.jpg",
    discount: "Yes Prepaid!",
  },
]

export function Bestsellers() {
  return (
    <section className="bg-card py-8 px-4">
      <div className="container mx-auto">
        <h2 className="text-2xl font-bold text-primary mb-6">
          Bestsellers from Across the Country
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-secondary/30 rounded-2xl p-4 relative group"
            >
              {/* Favorite button */}
              <button className="absolute top-6 right-6 z-10 p-2 bg-card rounded-full shadow-md hover:bg-primary hover:text-primary-foreground transition-colors">
                <Heart className="h-4 w-4" />
              </button>

              {/* Product image */}
              <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-card">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product info */}
              <h3 className="font-semibold text-foreground line-clamp-2 min-h-[3rem]">
                {product.name}
              </h3>

              <div className="flex items-center gap-2 mt-2">
                <span className="text-lg font-bold text-primary">
                  ₹{product.price}
                </span>
                <span className="text-xs text-green-600 font-medium">
                  {product.discount}
                </span>
              </div>

              <div className="flex items-center gap-1 mt-2">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">
                  {product.reviews}
                </span>
              </div>

              {/* Add to cart button */}
              <button className="absolute bottom-4 right-4 p-2 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-colors">
                <ShoppingCart className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-6">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8">
            VIEW ALL
          </Button>
        </div>
      </div>
    </section>
  )
}
