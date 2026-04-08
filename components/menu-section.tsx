import { Cake, Cookie, IceCream, Gift } from "lucide-react"

const categories = [
  { name: "Classic", icon: Cake },
  { name: "Gourmet", icon: Gift },
  { name: "Desserts", icon: IceCream },
  { name: "Cookies", icon: Cookie },
]

const menuIcons = [
  { icon: Cake, active: true },
  { icon: Gift, active: false },
  { icon: Cookie, active: false },
]

export function MenuSection() {
  return (
    <section className="bg-card rounded-t-[2rem] -mt-6 relative z-10 py-8 px-4">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Menu title and icons */}
          <div>
            <h2 className="text-3xl font-bold text-primary">Menu</h2>
            <p className="text-muted-foreground mt-1">What will you wish for?</p>
            <div className="flex gap-3 mt-4">
              {menuIcons.map((item, i) => (
                <button
                  key={i}
                  className={`p-3 rounded-lg transition-colors ${
                    item.active
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Category cards */}
          <div className="flex gap-4 flex-wrap justify-center md:justify-end">
            {categories.map((category) => (
              <button
                key={category.name}
                className="flex flex-col items-center gap-2 p-4 bg-card border-2 border-primary/20 rounded-xl hover:border-primary transition-colors min-w-[100px]"
              >
                <div className="p-3 bg-primary/10 rounded-lg">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="text-sm font-medium text-primary">
                  {category.name.toUpperCase()}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
