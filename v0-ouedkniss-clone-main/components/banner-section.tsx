export default function BannerSection() {
  return (
    <section className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Banner 1 */}
          <div className="relative h-48 rounded-lg overflow-hidden bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center text-white p-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">Premium Listings</h3>
              <p className="text-sm text-white/90">Stand out with premium visibility</p>
            </div>
          </div>

          {/* Banner 2 */}
          <div className="relative h-48 rounded-lg overflow-hidden bg-gradient-to-r from-accent to-accent/80 flex items-center justify-center text-white p-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">Sell Faster</h3>
              <p className="text-sm text-white/90">Connect with thousands of buyers</p>
            </div>
          </div>

          {/* Banner 3 */}
          <div className="relative h-48 rounded-lg overflow-hidden bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center text-white p-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold mb-2">Safe Trading</h3>
              <p className="text-sm text-white/90">Trusted community marketplace</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
