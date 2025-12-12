"use client"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import {
  Store,
  Home,
  Car,
  Smartphone,
  Monitor,
  Shirt,
  Armchair,
  Sparkles,
  Utensils,
  Briefcase,
  Wrench,
  Plane,
  Heart,
  User,
  Settings,
  LogOut,
  X,
} from "lucide-react"
import { useSidebar } from "@/components/sidebar-context"

export default function MySidebarMenu() {
  const { isOpen, setIsOpen } = useSidebar()

  const mainCategories = [
    { icon: Store, label: "Boutiques", href: "#" },
    { icon: Smartphone, label: "Realme", href: "#" },
    { icon: Home, label: "Immobilier", href: "#" },
    { icon: Car, label: "Automobiles & Véhicules", href: "#" },
    { icon: Wrench, label: "Pièces détachées", href: "#" },
    { icon: Smartphone, label: "Téléphones & Accessoires", href: "#" },
    { icon: Monitor, label: "Informatique", href: "#" },
    { icon: Monitor, label: "Électroménager & Électronique", href: "#" },
    { icon: Shirt, label: "Vêtements & Accessoires", href: "#" },
    { icon: Sparkles, label: "Santé & Beauté", href: "#" },
    { icon: Armchair, label: "Meubles & Maison", href: "#" },
    { icon: Home, label: "Loisirs & Divertissements", href: "#" },
    { icon: Briefcase, label: "Sport", href: "#" },
    { icon: Briefcase, label: "Emploi", href: "#" },
    { icon: Wrench, label: "Matériaux & Équipement", href: "#" },
    { icon: Utensils, label: "Alimentaires", href: "#" },
    { icon: Wrench, label: "Services", href: "#" },
    { icon: Plane, label: "Voyages", href: "#" },
  ]

  const userMenu = [
    { icon: User, label: "Mon compte", href: "#" },
    { icon: Heart, label: "Favoris", href: "#" },
    { icon: Settings, label: "Paramètres", href: "#" },
    { icon: LogOut, label: "Déconnexion", href: "#" },
  ]

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsOpen(false)} />}

      <Sidebar
        className={`fixed left-0 top-0 h-screen z-50 transition-transform duration-300 ${
          !isOpen ? "-translate-x-full" : "translate-x-0"
        }`}
      >
        <SidebarHeader className="border-b border-border pb-4">
          <div className="flex items-center justify-between px-4">
            <div className="text-xl font-bold">
              <span className="text-accent">OK</span>
              <span className="text-primary"> Ouedkniss</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:bg-accent/10 p-1 rounded"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>
        </SidebarHeader>

        <SidebarContent className="overflow-y-auto">
          <SidebarMenu>
            {mainCategories.map((category) => (
              <SidebarMenuItem key={category.label}>
                <SidebarMenuButton
                  asChild
                  tooltip={category.label}
                  className="hover:bg-accent hover:text-accent-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  <a href={category.href} className="flex items-center gap-3 px-4 py-2">
                    <category.icon className="w-5 h-5" />
                    <span>{category.label}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>

          <SidebarSeparator className="my-4" />

          <div className="px-4 py-2">
            <SidebarMenu>
              {userMenu.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.label}
                    className="hover:bg-accent hover:text-accent-foreground"
                    onClick={() => setIsOpen(false)}
                  >
                    <a href={item.href} className="flex items-center gap-3 px-4 py-2">
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </div>
        </SidebarContent>
      </Sidebar>
    </>
  )
}
