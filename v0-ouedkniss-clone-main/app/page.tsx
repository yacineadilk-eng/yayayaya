import Header from "@/components/header"
import SidebarMenu from "@/components/sidebar-menu"
import { SidebarInset } from "@/components/ui/sidebar"
import CategoryCarousel from "@/components/category-carousel"
import BannerSection from "@/components/banner-section"
import SponsoredListings from "@/components/sponsored-listings"
import StoresSection from "@/components/stores-section"
import RealEstateListings from "@/components/real-estate-listings"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <>
      <SidebarMenu />
      <SidebarInset>
        <Header />
        <main className="bg-background">
          <CategoryCarousel />
          <BannerSection />
          <SponsoredListings />
          <StoresSection />
          <RealEstateListings />
          <Footer />
        </main>
      </SidebarInset>
    </>
  )
}
