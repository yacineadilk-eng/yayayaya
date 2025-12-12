import { Button } from "@/components/ui/button"
import { MapPin, Heart, Share2 } from "lucide-react"

const properties = [
  {
    id: 1,
    title: "F3 Apartment for Rent",
    price: "2,290,000 DA",
    location: "Béjaïa Béjaïa",
    type: "Rent",
    image: "/apartment-rent.jpg",
  },
  {
    id: 2,
    title: "F4 Local for Rent",
    price: "8,000,000 DA",
    location: "Algiers El Achour",
    type: "Rent",
    image: "/local-rent.jpg",
  },
  {
    id: 3,
    title: "F3 Apartment for Sale",
    price: "3,800,000 DA",
    location: "Algiers Birkahadem",
    type: "Sale",
    image: "/apartment-sale.jpg",
  },
  {
    id: 4,
    title: "F4 Apartment for Rent",
    price: "3,800,000 DA",
    location: "Algiers El Achour",
    type: "Rent",
    image: "/apartment-rent.jpg",
  },
]

export default function RealEstateListings() {
  return (
    <section className="bg-white py-12 border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-foreground mb-8">Real Estate</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {properties.map((property) => (
            <div
              key={property.id}
              className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white group"
            >
              {/* Image */}
              <div className="relative h-40 bg-muted overflow-hidden">
                <img
                  src={property.image || "/placeholder.svg"}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-semibold">
                  {property.type}
                </div>
                <button className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:bg-muted">
                  <Heart size={16} className="text-muted-foreground" />
                </button>
              </div>

              {/* Content */}
              <div className="p-3">
                <h3 className="font-semibold text-foreground mb-1 line-clamp-1 text-sm">{property.title}</h3>
                <p className="text-lg font-bold text-accent mb-2">{property.price}</p>

                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                  <MapPin size={14} />
                  {property.location}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs border-border hover:bg-muted bg-transparent"
                  >
                    View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs border-border hover:bg-muted bg-transparent"
                  >
                    <Share2 size={12} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
