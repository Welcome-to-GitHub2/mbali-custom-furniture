"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

const galleryItems = [
  {
    id: 1,
    title: "Royal Velvet Headboard",
    category: "Headboards",
    image: "/images/headboard-detail.jpg",
    description: "Deep button-tufted headboard in navy velvet with gold accents",
  },
  {
    id: 2,
    title: "Modern L-Shape Sofa",
    category: "Couches",
    image: "/images/luxury-couch.jpg",
    description: "Spacious corner sofa in premium grey fabric with high-back design",
  },
  {
    id: 3,
    title: "Executive Wardrobe",
    category: "Wardrobes",
    image: "/images/custom-wardrobe.jpg",
    description: "Floor-to-ceiling custom wardrobe with sliding mirror doors",
  },
  {
    id: 4,
    title: "Floating Entertainment Unit",
    category: "TV Stands",
    image: "/images/tv-stand.jpg",
    description: "Wall-mounted TV stand with hidden cable management",
  },
  {
    id: 5,
    title: "Master Bedroom Suite",
    category: "Bedroom Packages",
    image: "/images/hero-bedroom.jpg",
    description: "Complete bedroom setup with headboard, pedestals, and bench",
  },
]

export function FeaturedGallery() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null)

  return (
    <section className="py-20 lg:py-28 bg-cream" aria-labelledby="gallery-heading">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">
            Our Work
          </span>
          <h2 id="gallery-heading" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
            Featured Creations
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            A glimpse of the custom furniture pieces we&apos;ve crafted for our clients across Mpumalanga and Gauteng.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {galleryItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className={`group relative overflow-hidden rounded-xl ${
                index === 0 ? "sm:col-span-2 sm:row-span-2 aspect-square" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-gold text-xs font-semibold tracking-wider uppercase">
                  {item.category}
                </span>
                <h3 className="text-lg font-serif font-bold text-cream mt-1">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button asChild size="lg" variant="outline" className="font-semibold">
            <Link href="/design-studio">
              Create Your Own Design
            </Link>
          </Button>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-cream hover:text-gold transition-colors"
            aria-label="Close lightbox"
          >
            <X className="h-8 w-8" />
          </button>
          <div 
            className="relative max-w-4xl w-full aspect-[4/3] rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage.image}
              alt={selectedImage.title}
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-charcoal to-transparent">
              <span className="text-gold text-sm font-semibold tracking-wider uppercase">
                {selectedImage.category}
              </span>
              <h3 className="text-2xl font-serif font-bold text-cream mt-1">
                {selectedImage.title}
              </h3>
              <p className="text-cream/70 mt-2">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
