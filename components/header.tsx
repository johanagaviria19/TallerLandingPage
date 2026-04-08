"use client"

import { Search, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const navItems = [
  "Cakes",
  "Theme Cakes",
  "Desserts",
  "Birthday",
  "Hampers",
  "Anniversary",
  "Occasions",
  "Occasions",
]

export function Header() {
  return (
    <header className="bg-card border-b-4 border-[#8B2D3B]">
      <div className="container mx-auto px-6">
        {/* Top bar */}
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="text-3xl font-bold tracking-tight text-[#8B2D3B]">
            Dakingo
          </Link>

          <div className="hidden md:flex items-center flex-1 max-w-lg mx-12">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-12 pr-14 py-2.5 border border-input rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#8B2D3B]/20"
              />
              <button className="absolute right-1 top-1/2 -translate-y-1/2 p-2 bg-[#8B2D3B] rounded-full hover:bg-[#7A2732] transition-colors">
                <Search className="h-4 w-4 text-white" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="text-[#8B2D3B] hover:opacity-80 transition-opacity">
              <ShoppingCart className="h-6 w-6" />
            </button>
            <button className="text-[#8B2D3B] text-sm font-medium hover:opacity-80 transition-opacity">
              Login/Signup
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 pb-4">
          {navItems.map((item, index) => (
            <Link
              key={`${item}-${index}`}
              href="#"
              className="text-[#8B2D3B] text-sm font-medium hover:opacity-70 transition-opacity"
            >
              {item}
            </Link>
          ))}
          <Button className="bg-[#8B2D3B] text-white hover:bg-[#7A2732] rounded-full px-8 py-2 text-sm font-semibold ml-auto">
            ORDER NOW
          </Button>
        </nav>
      </div>
    </header>
  )
}
