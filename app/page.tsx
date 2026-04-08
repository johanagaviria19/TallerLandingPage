import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { MenuSection } from "@/components/menu-section"
import { Bestsellers } from "@/components/bestsellers"
import { OurPromise } from "@/components/our-promise"
import { MagicalTicket } from "@/components/magical-ticket"
import { Gallery } from "@/components/gallery"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <Bestsellers />
        <div className="bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <OurPromise />
                <MagicalTicket />
              </div>
              <Gallery />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
