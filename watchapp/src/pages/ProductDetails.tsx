import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { Footer } from '@/components/layout/Footer'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductInfo } from '@/components/product/ProductInfo'
import { CTAButtons } from '@/components/product/CTAButtons'
import { ColorSelector } from '@/components/product/ColorSelector'
import { StrapSelector } from '@/components/product/StrapSelector'
import { SizeSelector } from '@/components/product/SizeSelector'
import { QuantitySelector } from '@/components/product/QuantitySelector'
import { ProductHighlights } from '@/components/sections/ProductHighlights'
import { SpecificationsAccordion } from '@/components/sections/SpecificationsAccordion'
import { ProductStory } from '@/components/sections/ProductStory'
import { ProductTimeline } from '@/components/sections/ProductTimeline'
import { CustomerReviews } from '@/components/sections/CustomerReviews'
import { RelatedProducts } from '@/components/sections/RelatedProducts'
import { FAQSection } from '@/components/sections/FAQSection'
import { NewsletterSection } from '@/components/sections/NewsletterSection'
import {
  luxuryWatch,
  reviews,
  timeline,
  relatedProducts,
  faqs,
  breadcrumbs,
} from '@/data/mockData'

export function ProductDetails() {
  const [selectedColor, setSelectedColor] = useState('black')
  const [selectedStrap, setSelectedStrap] = useState('leather')
  const [selectedSize, setSelectedSize] = useState('s42')
  const [quantity, setQuantity] = useState(1)

  const selectedStrapData = luxuryWatch.straps.find(
    (s) => s.id === selectedStrap
  )
  const strapPrice = selectedStrapData?.price ?? 0

  const handleAddToCart = () => {
    console.log('Added to cart:', {
      product: luxuryWatch.name,
      color: selectedColor,
      strap: selectedStrap,
      size: selectedSize,
      quantity,
    })
  }

  const handleBuyNow = () => {
    console.log('Buy now:', {
      product: luxuryWatch.name,
      color: selectedColor,
      strap: selectedStrap,
      size: selectedSize,
      quantity,
    })
  }

  const handleWishlist = () => {
    console.log('Added to wishlist')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: luxuryWatch.name,
        text: 'Check out this luxury watch!',
        url: window.location.href,
      })
    }
  }

  const handleCompare = () => {
    console.log('Opened comparison view')
  }

  return (
    <div className="bg-luxury-black text-luxury-white min-h-screen">
      <Header />
      <Breadcrumb items={breadcrumbs.map((item) => ({
        ...item,
        isActive: item === breadcrumbs[breadcrumbs.length - 1],
      }))} />

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left Column - Gallery and Images */}
          <div>
            <ProductGallery images={luxuryWatch.images} />
          </div>

          {/* Right Column - Product Details */}
          <div className="space-y-8">
            <ProductInfo
              product={luxuryWatch}
              selectedStrapPrice={strapPrice}
            />

            {/* Selectors */}
            <div className="space-y-6 py-6 border-t border-luxury-gold/10">
              <ColorSelector
                colors={luxuryWatch.colors}
                selected={selectedColor}
                onSelect={setSelectedColor}
              />

              <StrapSelector
                straps={luxuryWatch.straps}
                selected={selectedStrap}
                onSelect={setSelectedStrap}
              />

              <SizeSelector
                sizes={luxuryWatch.sizes}
                selected={selectedSize}
                onSelect={setSelectedSize}
              />

              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
              />
            </div>

            {/* CTA Buttons */}
            <CTAButtons
              inStock={luxuryWatch.inStock}
              onAddToCart={handleAddToCart}
              onBuyNow={handleBuyNow}
              onWishlist={handleWishlist}
              onShare={handleShare}
              onCompare={handleCompare}
            />
          </div>
        </section>

        {/* Product Highlights */}
        <ProductHighlights highlights={luxuryWatch.highlights} />

        {/* Product Story */}
        <ProductStory
          story={luxuryWatch.story}
          productName={luxuryWatch.name}
        />

        {/* Timeline */}
        <ProductTimeline events={timeline} />

        {/* Specifications */}
        <SpecificationsAccordion specifications={luxuryWatch.specifications} />

        {/* Customer Reviews */}
        <CustomerReviews reviews={reviews} />

        {/* FAQ */}
        <FAQSection faqs={faqs} />

        {/* Related Products */}
        <RelatedProducts products={relatedProducts} />

        {/* Newsletter */}
        <NewsletterSection />
      </main>

      <Footer />
    </div>
  )
}

export default ProductDetails
