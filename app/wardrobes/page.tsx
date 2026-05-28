import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Check, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Custom Wardrobes | Built-in & Freestanding Wardrobes",
  description: "Premium custom-made wardrobes and closets. Built-in sliding door wardrobes, freestanding options, and walk-in closet solutions. Serving KwaMhlanga, Pretoria, Centurion & Johannesburg.",
  keywords: [
    "custom wardrobes KwaMhlanga",
    "built-in wardrobes Mpumalanga",
    "sliding door wardrobe Pretoria",
    "custom closets Gauteng",
    "bedroom wardrobes South Africa",
    "fitted wardrobes Centurion",
  ],
  openGraph: {
    title: "Custom Wardrobes | Mbali Custom Furniture & Interiors",
    description: "Premium custom-made wardrobes. Built-in, freestanding, and walk-in closet solutions.",
    url: "https://mbalicustomfurniture.co.za/wardrobes",
  },
}

const wardrobeTypes = [
  {
    name: "Built-in Sliding Door",
    description: "Floor-to-ceiling wardrobes with smooth sliding doors that maximize space",
    features: ["Space-saving design", "Mirror door options", "Custom interior layout"],
  },
  {
    name: "Hinged Door Wardrobe",
    description: "Classic wardrobes with traditional opening doors for full visibility",
    features: ["Full access view", "Soft-close hinges", "Various door styles"],
  },
  {
    name: "Freestanding Wardrobe",
    description: "Standalone units that can be moved and repositioned as needed",
    features: ["Portable flexibility", "No installation required", "Quick delivery"],
  },
  {
    name: "Walk-in Closet",
    description: "Luxurious dressing room solutions for larger spaces",
    features: ["Open shelving", "Display areas", "Seating options"],
  },
]

const interiorFeatures = [
  "Hanging rails at multiple heights",
  "Adjustable shelving",
  "Drawer units",
  "Shoe racks",
  "Tie and belt holders",
  "LED lighting",
  "Full-length mirrors",
  "Jewelry drawers",
]

export default function WardrobesPage() {
  const whatsappNumber = "27762094654"
  const whatsappMessage = encodeURIComponent("Hi Mbali Custom Furniture! I'm interested in a custom wardrobe. Can you help me with a quote?")

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-charcoal text-cream overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/custom-wardrobe.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Storage Solutions
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mt-3 mb-6 text-balance">
              Custom Wardrobes & Closets
            </h1>
            <p className="text-lg text-cream/70 leading-relaxed mb-8 max-w-2xl">
              Maximize your storage with beautifully designed custom wardrobes. From built-in sliding door units to walk-in closets, we create storage solutions that fit your space perfectly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
                <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Get a Free Quote
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10">
                <Link href="/contact">
                  Book a Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Wardrobe Types */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Wardrobe Types
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-3 mb-4">
              Find Your Perfect Wardrobe
            </h2>
            <p className="text-muted-foreground text-lg">
              We offer a range of wardrobe styles to suit any bedroom and storage requirement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {wardrobeTypes.map((type) => (
              <div key={type.name} className="bg-card rounded-2xl p-8 border border-border hover:border-gold/30 transition-colors">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                  {type.name}
                </h3>
                <p className="text-muted-foreground mb-6">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-gold" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interior Features */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/custom-wardrobe.jpg"
                alt="Custom wardrobe interior organization"
                fill
                className="object-cover"
              />
            </div>
            
            <div>
              <span className="text-gold text-sm font-semibold tracking-wider uppercase">
                Interior Design
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-3 mb-6">
                Organized Down to the Last Detail
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Every wardrobe interior is customized to your storage needs. Tell us what you need to store, and we&apos;ll design the perfect layout.
              </p>
              
              <div className="grid grid-cols-2 gap-3">
                {interiorFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-gold flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process & CTA */}
      <section className="py-20 lg:py-28 bg-charcoal text-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-cream mt-3 mb-6">
              From Concept to Installation
            </h2>
            <p className="text-cream/70 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
              Our team will visit your home to take measurements, discuss your needs, and provide a detailed quote. Once approved, we build and install your custom wardrobe.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-serif font-bold text-gold">1</span>
                </div>
                <h3 className="font-semibold text-cream mb-2">Consultation</h3>
                <p className="text-sm text-cream/60">We visit your home to measure and discuss your needs</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-serif font-bold text-gold">2</span>
                </div>
                <h3 className="font-semibold text-cream mb-2">Design & Quote</h3>
                <p className="text-sm text-cream/60">Receive a detailed design and transparent pricing</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-serif font-bold text-gold">3</span>
                </div>
                <h3 className="font-semibold text-cream mb-2">Build & Install</h3>
                <p className="text-sm text-cream/60">We build your wardrobe and install it at your home</p>
              </div>
            </div>

            <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
              <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                Request a Free Consultation
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
