import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    name: "Headboards",
    description: "Stunning upholstered headboards in velvet, suede, and leather-look fabrics",
    image: "/images/headboard-detail.jpg",
    href: "/headboards",
  },
  {
    name: "Couches & Sofas",
    description: "Custom-made couches from 2-seaters to luxurious U-shaped sectionals",
    image: "/images/luxury-couch.jpg",
    href: "/couches",
  },
  {
    name: "Wardrobes",
    description: "Bespoke built-in and freestanding wardrobes for organized living",
    image: "/images/custom-wardrobe.jpg",
    href: "/wardrobes",
  },
  {
    name: "TV Stands",
    description: "Modern entertainment units designed to complement your space",
    image: "/images/tv-stand.jpg",
    href: "/tv-stands",
  },
]

export function CategoryHighlights() {
  return (
    <section className="py-20 lg:py-28 bg-background" aria-labelledby="categories-heading">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">
            Our Collections
          </span>
          <h2 id="categories-heading" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
            Furniture Crafted With Passion
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Every piece is custom-made to your exact specifications, ensuring a perfect fit for your home and style.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] block"
            >
              <Image
                src={category.image}
                alt={`${category.name} collection by Mbali Custom Furniture`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                <h3 className="text-2xl lg:text-3xl font-serif font-bold text-cream mb-2">
                  {category.name}
                </h3>
                <p className="text-cream/70 mb-4 max-w-sm">
                  {category.description}
                </p>
                <span className="inline-flex items-center text-gold font-semibold group-hover:gap-3 gap-2 transition-all">
                  Explore Collection
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bedroom Packages Banner */}
        <Link
          href="/bedroom-packages"
          className="group mt-8 block relative overflow-hidden rounded-2xl bg-charcoal"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-gold/20 to-transparent" />
          <div className="relative p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-gold text-sm font-semibold tracking-wider uppercase">
                Complete Solutions
              </span>
              <h3 className="text-2xl lg:text-3xl font-serif font-bold text-cream mt-2 mb-3">
                Bedroom Packages
              </h3>
              <p className="text-cream/70 max-w-xl">
                Get everything you need in one package — headboard, pedestals, and more at special bundle pricing.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 bg-gold text-charcoal px-6 py-3 rounded-full font-semibold group-hover:gap-3 transition-all flex-shrink-0">
              View Packages
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  )
}
