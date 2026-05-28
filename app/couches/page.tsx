import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Sparkles, Check } from "lucide-react"

export const metadata: Metadata = {
  title: "Custom Couches & Sofas | L-Shape, Corner & 3-Seater Sofas",
  description: "Premium custom-made couches and sofas. L-shape, corner, U-shape, 2-seater, and 3-seater options in velvet, suede, linen, and leather-look fabrics. Serving KwaMhlanga, Pretoria & Johannesburg.",
  keywords: [
    "custom couches KwaMhlanga",
    "L-shape sofa Mpumalanga",
    "corner couch Pretoria",
    "custom sofas Gauteng",
    "velvet couch South Africa",
    "luxury sofas Centurion",
  ],
  openGraph: {
    title: "Custom Couches & Sofas | Mbali Custom Furniture & Interiors",
    description: "Premium custom-made couches and sofas. Design your perfect sofa with our interactive configurator.",
    url: "https://mbalicustomfurniture.co.za/couches",
  },
}

const couchTypes = [
  {
    name: "2-Seater Sofa",
    description: "Perfect for apartments or as an accent piece",
    seats: "2 seats",
    image: "/images/luxury-couch.jpg",
  },
  {
    name: "3-Seater Sofa",
    description: "The classic choice for any living room",
    seats: "3 seats",
    image: "/images/luxury-couch.jpg",
  },
  {
    name: "L-Shape Sofa",
    description: "Versatile corner seating for larger spaces",
    seats: "5+ seats",
    image: "/images/luxury-couch.jpg",
  },
  {
    name: "U-Shape Sofa",
    description: "Maximum seating for the ultimate lounge experience",
    seats: "7+ seats",
    image: "/images/luxury-couch.jpg",
  },
]

const features = [
  "Custom sizes to fit your space perfectly",
  "Choice of arm styles: Square, Rounded, Slim, or No Arms",
  "Backrest options: Standard, Tufted, Cushion-back, High-back",
  "Premium fabrics: Velvet, Suede, Linen, Leather-look",
  "Leg styles: Wood, Metal, Hidden, or Block",
  "Optional extras: Ottoman, Storage, Scatter cushions",
]

const fabrics = [
  { name: "Velvet", color: "#36454F", description: "Luxuriously soft with a beautiful sheen" },
  { name: "Suede", color: "#5D4037", description: "Durable and sophisticated" },
  { name: "Linen", color: "#D4C4A8", description: "Natural and breathable" },
  { name: "Leather-Look", color: "#1a1a1a", description: "Easy-care premium finish" },
]

export default function CouchesPage() {
  const whatsappNumber = "27762094654"
  const whatsappMessage = encodeURIComponent("Hi Mbali Custom Furniture! I'm interested in a custom couch. Can you help me?")

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-charcoal text-cream overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/luxury-couch.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Our Collection
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mt-3 mb-6 text-balance">
              Custom Couches & Sofas
            </h1>
            <p className="text-lg text-cream/70 leading-relaxed mb-8 max-w-2xl">
              From cozy 2-seaters to luxurious U-shape sectionals, we craft sofas that fit your space and style perfectly. Choose every detail for a truly custom piece.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
                <Link href="/design-studio">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Design Your Couch
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10">
                <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Get a Quote
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Types Gallery */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Couch Types
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-3 mb-4">
              Find Your Perfect Size
            </h2>
            <p className="text-muted-foreground text-lg">
              Whether you need a compact sofa or a spacious sectional, we build it to your exact specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {couchTypes.map((type) => (
              <div key={type.name} className="group relative overflow-hidden rounded-2xl aspect-[4/3]">
                <Image
                  src={type.image}
                  alt={`${type.name} custom couch`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <span className="text-gold text-sm font-semibold">{type.seats}</span>
                  <h3 className="text-2xl font-serif font-bold text-cream mb-2">
                    {type.name}
                  </h3>
                  <p className="text-cream/70">{type.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fabrics Section */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Premium Materials
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-3 mb-4">
              Choose Your Fabric
            </h2>
            <p className="text-muted-foreground text-lg">
              All our fabrics are carefully selected for durability, comfort, and stunning aesthetics.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {fabrics.map((fabric) => (
              <div key={fabric.name} className="text-center">
                <div 
                  className="w-24 h-24 mx-auto rounded-full shadow-lg mb-4"
                  style={{ backgroundColor: fabric.color }}
                />
                <h3 className="font-semibold text-foreground mb-1">{fabric.name}</h3>
                <p className="text-sm text-muted-foreground">{fabric.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features & CTA */}
      <section className="py-20 lg:py-28 bg-charcoal text-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/luxury-couch.jpg"
                alt="Custom couch in modern living room"
                fill
                className="object-cover"
              />
            </div>
            
            <div>
              <span className="text-gold text-sm font-semibold tracking-wider uppercase">
                Fully Customizable
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-cream mt-3 mb-6">
                Built Exactly the Way You Want
              </h2>
              <ul className="space-y-4 mb-8">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="h-4 w-4 text-gold" />
                    </div>
                    <span className="text-cream/80">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
                  <Link href="/design-studio">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Design Your Couch
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10">
                  <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
