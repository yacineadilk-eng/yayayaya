import { Button } from "@/components/ui/button"
import { MapPin, Package } from "lucide-react"

const stores = [
  {
    id: 1,
    name: "Electronics Abbas",
    category: "Electronics",
    location: "Kouba, Algiers",
    products: 395,
    image: "/electronics-store-interior.png",
  },
  {
    id: 2,
    name: "HQ Motors",
    category: "Automobiles",
    location: "El Biar, Algiers",
    products: 10,
    image: "/modern-car-dealership.png",
  },
  {
    id: 3,
    name: "Residence Essalam",
    category: "Real Estate",
    location: "Boumerdes, Boumerdes",
    products: 4,
    image: "/modern-family-home.png",
  },
  {
    id: 4,
    name: "La Bonne Balance",
    category: "General",
    location: "Birtouta, Algiers",
    products: 6,
    image: "/local-grocery-store.png",
  },
]

export default function StoresSection() {
  return (
    <section className="bg-background py-12 border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground">Featured Stores</h2>
          <Button variant="outline" className="text-accent border-accent hover:bg-accent/5 bg-transparent">
            View All Stores
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stores.map((store) => (
            <div
              key={store.id}
              className="bg-white border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
            >
              {/* Logo */}
              <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-muted overflow-hidden">
                <img src={store.image || "/placeholder.svg"} alt={store.name} className="w-full h-full object-cover" />
              </div>

              {/* Store Info */}
              <h3 className="font-bold text-lg text-foreground mb-1">{store.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{store.category}</p>

              {/* Location */}
              <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-2">
                <MapPin size={14} />
                {store.location}
              </div>

              {/* Products Count */}
              <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-4">
                <Package size={14} />
                {store.products} Products
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 text-xs border-border hover:bg-muted bg-transparent"
                >
                  Contact
                </Button>
                <Button size="sm" className="flex-1 text-xs bg-accent hover:bg-accent/90 text-accent-foreground">
                  Follow
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
