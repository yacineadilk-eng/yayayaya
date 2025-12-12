"use client"

import { useState } from "react"
import { Search, ShoppingCart, User, Menu } from "lucide-react"
import { useSidebar } from "@/components/sidebar-context"
import { Button } from "@/components/ui/button"

export default function Header() {
  const { isOpen: sidebarOpen, toggleOpen: toggleSidebar } = useSidebar()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Hamburger Button next to Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleSidebar}
              className="text-foreground hover:bg-accent/10 p-2 rounded transition-colors"
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>

            {/* Logo */}
            <div className="text-2xl font-bold flex-shrink-0">
              <span className="text-accent">OK</span>
              <span className="text-primary"> Ouedkniss</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg hidden md:block">
            <div className="flex items-center border border-input rounded-lg bg-input px-4">
              <input
                type="text"
                placeholder="Votre recherche ici"
                className="flex-1 py-2 bg-transparent focus:outline-none text-foreground placeholder-muted-foreground"
              />
              <Search size={20} className="text-accent" />
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <ShoppingCart size={20} />
            </Button>
            <Button variant="ghost" size="icon">
              <User size={20} />
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden mt-3">
          <div className="flex items-center border border-input rounded-lg bg-input px-4">
            <input
              type="text"
              placeholder="Votre recherche ici"
              className="flex-1 py-2 bg-transparent focus:outline-none text-foreground placeholder-muted-foreground"
            />
            <Search size={18} className="text-accent" />
          </div>
        </div>

        {/* Mobile Menu */}
        {sidebarOpen && (
          <div className="md:hidden mt-4 space-y-2">
            <Button variant="ghost" className="w-full justify-start">
              <ShoppingCart className="mr-2" size={18} />
              My Cart
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              <User className="mr-2" size={18} />
              My Account
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
