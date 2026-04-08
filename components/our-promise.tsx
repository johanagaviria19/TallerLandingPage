import { Clock, Palette, ShoppingBag, Sparkles } from "lucide-react"

const promises = [
  { icon: Clock, label: "ON TIME", sublabel: "DELIVERY" },
  { icon: Palette, label: "5100+", sublabel: "DESIGNS" },
  { icon: ShoppingBag, label: "2 CR+", sublabel: "ORDERS" },
  { icon: Sparkles, label: "BAKED", sublabel: "FRESH" },
]

export function OurPromise() {
  return (
    <section className="bg-card py-8 px-4">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-primary italic">Our Promise</h2>
        <p className="text-muted-foreground mt-1">
          {"There's no secret spell – only honest the work!"}
        </p>

        {/* Promise cards */}
        <div className="mt-6 bg-secondary/50 rounded-2xl p-6">
          <p className="text-sm text-foreground mb-4">
            {"A glimpse of our secret spell – only honest world!"}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {promises.map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="p-3 bg-card rounded-xl shadow-sm mb-2">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <span className="text-xs font-bold text-primary">
                  {item.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.sublabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
