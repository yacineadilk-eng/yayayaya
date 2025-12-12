"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const categories = [
  { name: "Boutiques", icon: "🏪" },
  { name: "Realme", icon: "📱" },
  { name: "Immobilier", icon: "🏠" },
  { name: "Automobiles", icon: "🚗" },
  { name: "Pièces détachées", icon: "⚙️" },
  { name: "Téléphones", icon: "📲" },
  { name: "Informatique", icon: "💻" },
  { name: "Électroménager", icon: "🔌" },
  { name: "Vêtements", icon: "👕" },
  { name: "Santé & Beauté", icon: "💄" },
  { name: "Meubles", icon: "🛋️" },
  { name: "Sport", icon: "⚽" },
]

export default function CategoryCarousel() {
  const [scrollPosition, setScrollPosition] = useState(0)

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("category-scroll")
    if (container) {
      const scrollAmount = 300
      if (direction === "left") {
        container.scrollBy({ left: -scrollAmount, behavior: "smooth" })
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" })
      }
    }
  }

  return (
    <section className="bg-background py-8 border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll("left")}
            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md border border-border hover:bg-muted"
          >
            <ChevronLeft size={20} className="text-primary" />
          </button>

          {/* Categories Container */}
          <div id="category-scroll" className="flex gap-4 overflow-x-auto scroll-smooth pb-2 hide-scrollbar">
            {categories.map((category, index) => (
              <button
                key={index}
                className="flex flex-col items-center gap-2 flex-shrink-0 p-4 rounded-lg hover:bg-muted transition-colors group"
              >
                <div className="w-16 h-16 rounded-full bg-muted group-hover:bg-accent/10 flex items-center justify-center text-2xl">
                  {category.icon}
                </div>
                <span className="text-sm font-medium text-center whitespace-nowrap text-foreground">
                  {category.name}
                </span>
              </button>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll("right")}
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-md border border-border hover:bg-muted"
          >
            <ChevronRight size={20} className="text-primary" />
          </button>
        </div>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  )
}
