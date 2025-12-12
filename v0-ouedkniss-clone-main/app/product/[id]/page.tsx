import Header from "@/components/header"
import SidebarMenu from "@/components/sidebar-menu"
import { SidebarInset } from "@/components/ui/sidebar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { MapPin, Heart, Share2, Phone, ArrowLeft, Calendar, User } from "lucide-react"
import Link from "next/link"

// Données du produit (en production, cela viendrait d'une API)
const productData: Record<string, any> = {
  "1": {
    id: 1,
    title: "Apartment F2 in Prime Location",
    price: "12,000 DA",
    location: "Algiers",
    image: "/modern-city-apartment.png",
    tag: "Featured",
    description: "Magnifique appartement F2 situé dans un emplacement privilégié à Alger. Appartement moderne et bien entretenu avec toutes les commodités nécessaires. Idéal pour une famille ou un couple.",
    details: {
      rooms: "2 pièces",
      surface: "65 m²",
      floor: "3ème étage",
      furnished: "Meublé",
      available: "Immédiatement"
    },
    seller: {
      name: "Ahmed Benali",
      phone: "+213 555 123 456",
      verified: true
    },
    date: "Il y a 2 jours"
  }
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = productData[params.id]

  if (!product) {
    return (
      <>
        <SidebarMenu />
        <SidebarInset>
          <Header />
          <main className="bg-background min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
              <Link href="/">
                <Button>Retour à l'accueil</Button>
              </Link>
            </div>
          </main>
        </SidebarInset>
      </>
    )
  }

  return (
    <>
      <SidebarMenu />
      <SidebarInset>
        <Header />
        <main className="bg-background min-h-screen">
          <div className="max-w-7xl mx-auto px-4 py-6">
            {/* Bouton retour */}
            <Link href="/">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft size={16} className="mr-2" />
                Retour
              </Button>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Colonne principale - Images et description */}
              <div className="lg:col-span-2">
                {/* Image principale */}
                <div className="bg-white rounded-lg border border-border overflow-hidden mb-6">
                  <div className="relative h-96 bg-muted">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded text-sm font-semibold">
                      {product.tag}
                    </div>
                    <button className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg hover:bg-muted transition-colors">
                      <Heart size={20} className="text-muted-foreground" />
                    </button>
                  </div>
                </div>

                {/* Description */}
                <div className="bg-white rounded-lg border border-border p-6 mb-6">
                  <h2 className="text-2xl font-bold text-foreground mb-4">Description</h2>
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>

                {/* Détails */}
                <div className="bg-white rounded-lg border border-border p-6">
                  <h2 className="text-2xl font-bold text-foreground mb-4">Détails</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Pièces</p>
                      <p className="font-semibold">{product.details.rooms}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Surface</p>
                      <p className="font-semibold">{product.details.surface}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Étage</p>
                      <p className="font-semibold">{product.details.floor}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Meublé</p>
                      <p className="font-semibold">{product.details.furnished}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-sm text-muted-foreground mb-1">Disponibilité</p>
                      <p className="font-semibold">{product.details.available}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Colonne latérale - Prix et contact */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg border border-border p-6 sticky top-4">
                  {/* Prix */}
                  <div className="mb-6">
                    <p className="text-3xl font-bold text-accent mb-2">{product.price}</p>
                    <h1 className="text-xl font-bold text-foreground mb-4">{product.title}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <MapPin size={18} />
                      <span>{product.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar size={16} />
                      <span>{product.date}</span>
                    </div>
                  </div>

                  {/* Boutons d'action */}
                  <div className="space-y-3 mb-6">
                    <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                      <Phone size={18} className="mr-2" />
                      {product.seller.phone}
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Share2 size={18} className="mr-2" />
                      Partager
                    </Button>
                  </div>

                  {/* Informations vendeur */}
                  <div className="border-t border-border pt-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                        <User size={24} className="text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-semibold">{product.seller.name}</p>
                        {product.seller.verified && (
                          <p className="text-xs text-green-600">✓ Vérifié</p>
                        )}
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      Voir le profil
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </SidebarInset>
    </>
  )
}


