import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Check, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Custom TV Stands & Entertainment Units | Modern & Classic Designs",
  description: "Premium custom-made TV stands and entertainment units. Floating, floor-standing, and wall-mounted options. Serving KwaMhlanga, Pretoria, Centurion & Johannesburg.",
  keywords: [
    "custom TV stands KwaMhlanga",
    "entertainment units Mpumalanga",
    "floating TV stand Pretoria",
    "TV cabinet Gauteng",
    "media console South Africa",
    "custom TV unit Centurion",
  ],
  openGraph: {
    title: "Custom TV Stands | Mbali Custom Furniture & Interiors",
    description: "Premium custom-made TV stands and entertainment units for modern living rooms.",
    url: "https://mbalicustomfurniture.co.za/tv-stands",
  },
}

const tvStandTypes = [
  {
    name: "Floating TV Unit",
    description: "Wall-mounted design that creates a sleek, modern look with easy floor cleaning",
    features: ["Wall-mounted", "Hidden cable management", "Modern aesthetic"],
  },
  {
    name: "Floor-Standing Console",
    description: "Traditional entertainment center with ample storage for all your media devices",
    features: ["Spacious storage", "Multiple shelves", "Classic style"],
  },
  {
    name: "Corner TV Stand",
    description: "Space-efficient design perfect for rooms where corners need to be utilized",
    features: ["Corner-fitting", "Space-saving", "Unique positioning"],
  },
  {
    name: "Full Wall Unit",
    description: "Complete entertainment wall with integrated shelving and display areas",
    features: ["Integrated shelving", "Display areas", "Statement piece"],
  },
]

const features = [
  "Custom sizing to fit your TV and space",
  "Hidden cable management systems",
  "Built-in storage for media devices",
  "Choice of finishes and colors",
  "Optional LED lighting",
  "Matching furniture available",
]

export default function TVStandsPage() {
  const whatsappNumber = "27762094654"
  const whatsappMessage = encodeURIComponent("Hi Mbali Custom Furniture! I'm interested in a custom TV stand. Can you help me with a quote?")

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-charcoal text-cream overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/tv-stand.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Entertainment Solutions
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mt-3 mb-6 text-balance">
              Custom TV Stands & Media Units
            </h1>
            <p className="text-lg text-cream/70 leading-relaxed mb-8 max-w-2xl">
              Showcase your entertainment system with a custom-designed TV stand. From floating modern units to classic floor-standing consoles, we create the perfect centerpiece for your living room.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
                <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Get a Quote
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10">
                <Link href="/custom-orders">
                  Custom Design Request
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Types Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Our Designs
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-3 mb-4">
              TV Stand Styles
            </h2>
            <p className="text-muted-foreground text-lg">
              Choose from a variety of styles to complement your living room decor.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {tvStandTypes.map((type) => (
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

      {/* Features & Image */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-gold text-sm font-semibold tracking-wider uppercase">
                Custom Features
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-3 mb-6">
                Designed for Your Space
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Every TV stand is built to your exact specifications. Tell us your TV size, storage needs, and style preferences, and we&apos;ll create the perfect entertainment unit.
              </p>
              
              <ul className="space-y-4 mb-8">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <Check className="h-4 w-4 text-gold" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
                <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Discuss Your Design
                </a>
              </Button>
            </div>
            
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/tv-stand.jpg"
                alt="Custom floating TV stand in modern living room"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-charcoal text-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-cream mb-6">
              Ready to Upgrade Your Living Room?
            </h2>
            <p className="text-cream/70 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
              Send us your TV measurements and room photos, and we&apos;ll design a custom TV stand that fits perfectly and looks stunning.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
                <a href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Get a Free Quote
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10">
                <Link href="/couches">
                  View Matching Couches
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
