import { Ticket, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const avatars = [
  "/images/hero-cake.jpg",
  "/images/chocolate-slice.jpg",
  "/images/truffle-cake.jpg",
  "/images/choco-chip-cake.jpg",
  "/images/tropical-cake.jpg",
]

export function MagicalTicket() {
  return (
    <section className="bg-card py-8 px-4">
      <div className="container mx-auto space-y-6">
        {/* Magical Ticket Banner */}
        <div className="bg-secondary/50 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-200 to-amber-400 rounded-lg flex items-center justify-center shadow-lg transform -rotate-12">
                <Ticket className="h-10 w-10 text-amber-800" />
              </div>
              <Sparkles className="absolute -top-2 -right-2 h-6 w-6 text-amber-500" />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-foreground">
              THE MAGICAL TICKET
            </h3>
            <p className="text-muted-foreground text-sm mt-1">
              Add 3 reminders in your account.
              <br />
              Win offers worth Rs. 750
            </p>
            <Button className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
              UNLOCK NOW
            </Button>
          </div>
        </div>

        {/* Social Follow */}
        <div className="bg-secondary/50 rounded-2xl p-4 flex items-center gap-4">
          <div className="flex -space-x-3">
            {avatars.map((src, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full border-2 border-card overflow-hidden"
              >
                <Image
                  src={src}
                  alt={`User ${i + 1}`}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
          <p className="text-sm font-medium text-foreground">
            Follow us on social!
          </p>
        </div>
      </div>
    </section>
  )
}
