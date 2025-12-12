"use client"

import { Heart, MapPin, Phone, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const listings = [
  {
    id: 1,
    title: "Apartment F2 in Prime Location",
    price: "12,000 DA",
    location: "Algiers",
    image: "/modern-city-apartment.png",
    tag: "Featured",
  },
  {
    id: 2,
    title: "Modern F3 Apartment",
    price: "15,500 DA",
    location: "Cheraga, Algiers",
    image: "/modern-apartment-living.png",
    tag: "Hot",
  },
  {
    id: 3,
    title: "Electronic Components",
    price: "1,500 DA",
    location: "Algiers",
    image: "/electronics-components.png",
    tag: "Sale",
  },
  {
    id: 4,
    title: "F3 Apartment Complex",
    price: "18,000 DA",
    location: "Kouba, Algiers",
    image: "/modern-apartment-complex.png",
    tag: "New",
  },
  {
    id: 5,
    title: "F3 Apartment Downtown",
    price: "16,000 DA",
    location: "Cheraga",
    image: "/downtown-apartment.png",
    tag: "Featured",
  },
  {
    id: 6,
    title: "F4 Luxury Apartment",
    price: "22,000 DA",
    location: "Cheraga",
    image: "/luxury-apartment-interior.png",
    tag: "Premium",
  },
]

export default function SponsoredListings() {
  return (
    <section className="bg-white py-12 border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground">Sponsored</h2>
          <Button variant="outline" className="text-accent border-accent hover:bg-accent/5 bg-transparent">
            View More
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing) => {
            // Rendre le premier produit (id: 1) cliquable
            const isClickable = listing.id === 1
            const CardContent = (
              <>
                {/* Image */}
                <div className="relative h-40 bg-muted overflow-hidden">
                  <img
                    src={listing.image || "/placeholder.svg"}
                    alt={listing.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-3 py-1 rounded text-xs font-semibold">
                    {listing.tag}
                  </div>
                  <button 
                    className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-md hover:bg-muted"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                    }}
                  >
                    <Heart size={18} className="text-muted-foreground" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-2">{listing.title}</h3>
                  <p className="text-2xl font-bold text-accent mb-3">{listing.price}</p>

                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
                    <MapPin size={16} />
                    {listing.location}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs border-border hover:bg-muted bg-transparent"
                      onClick={(e) => {
                        if (!isClickable) {
                          e.preventDefault()
                          e.stopPropagation()
                        }
                      }}
                    >
                      <Phone size={14} className="mr-1" />
                      Contact
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs border-border hover:bg-muted bg-transparent"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                      }}
                    >
                      <Share2 size={14} className="mr-1" />
                      Share
                    </Button>
                  </div>
                </div>
              </>
            )

            if (isClickable) {
              return (
                <Link
                  key={listing.id}
                  href={`/product/${listing.id}`}
                  className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white group cursor-pointer block"
                >
                  {CardContent}
                </Link>
              )
            }

            return (
              <div
                key={listing.id}
                className="border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white group"
              >
                {CardContent}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
