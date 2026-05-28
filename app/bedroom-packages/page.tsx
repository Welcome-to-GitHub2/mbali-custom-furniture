import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Check, Star, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Bedroom Packages | Complete Bedroom Furniture Sets",
  description: "Complete bedroom furniture packages with headboard, pedestals, dresser, and more. Basic to Luxury packages available. Serving KwaMhlanga, Pretoria, Centurion & Johannesburg.",
  keywords: [
    "bedroom packages KwaMhlanga",
    "bedroom furniture sets Mpumalanga",
    "complete bedroom Pretoria",
    "bedroom suite Gauteng",
    "furniture packages South Africa",
    "bedroom sets Centurion",
  ],
  openGraph: {
    title: "Bedroom Packages | Mbali Custom Furniture & Interiors",
    description: "Complete bedroom furniture packages. Get everything you need at bundle pricing.",
    url: "https://mbalicustomfurniture.co.za/bedroom-packages",
  },
}

const packages = [
  {
    name: "Basic Package",
    price: "R8,500",
    priceNote: "Queen size",
    description: "Essential pieces for a beautiful bedroom",
    includes: [
      "Upholstered headboard",
      "2 matching pedestals",
    ],
    popular: false,
  },
  {
    name: "Standard Package",
    price: "R14,500",
    priceNote: "Queen size",
    description: "Complete bedroom setup for everyday comfort",
    includes: [
      "Upholstered headboard",
      "2 matching pedestals",
      "Bedroom bench",
      "Choice of fabric & color",
    ],
    popular: false,
  },
  {
    name: "Premium Package",
    price: "R22,000",
    priceNote: "Queen size",
    description: "Elevated style with extra storage",
    includes: [
      "Upholstered headboard",
      "2 matching pedestals",
      "Bedroom bench",
      "Blanket box",
      "Choice of fabric & color",
      "Button-tufting or panels",
    ],
    popular: true,
  },
  {
    name: "Luxury Package",
    price: "R35,000",
    priceNote: "Queen size",
    description: "The ultimate bedroom transformation",
    includes: [
      "Custom headboard (any style)",
      "2 deluxe pedestals",
      "Bedroom bench",
      "Blanket box",
      "Dressing table with mirror",
      "Choice of premium fabric",
      "Any style or tufting",
      "Priority production",
    ],
    popular: false,
  },
]

const addOns = [
  { name: "Upgrade to King size", price: "+R2,500" },
  { name: "Extra tall headboard", price: "+R1,200" },
  { name: "Mini bedroom rug", price: "+R800" },
  { name: "Scatter cushions (set of 4)", price: "+R600" },
]

export default function BedroomPackagesPage() {
  const whatsappNumber = "27762094654"

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-charcoal text-cream overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/hero-bedroom.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Complete Solutions
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mt-3 mb-6 text-balance">
              Bedroom Packages
            </h1>
            <p className="text-lg text-cream/70 leading-relaxed mb-8 max-w-2xl">
              Get your complete bedroom furniture at bundle pricing. Each package includes matching pieces custom-made in your choice of fabric and color.
            </p>
            <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
              <a href="#packages">
                View Packages
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section id="packages" className="py-20 lg:py-28 bg-background scroll-mt-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Choose Your Package
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-3 mb-4">
              Bedroom Furniture Packages
            </h2>
            <p className="text-muted-foreground text-lg">
              All packages are fully customizable. Choose your size, fabric, color, and style.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => {
              const whatsappMessage = encodeURIComponent(`Hi Mbali Custom Furniture! I'm interested in the ${pkg.name} at ${pkg.price}. Can you help me with more details?`)
              
              return (
                <div
                  key={pkg.name}
                  className={cn(
                    "relative bg-card rounded-2xl border p-6 flex flex-col",
                    pkg.popular 
                      ? "border-gold shadow-lg scale-105 lg:scale-110 z-10" 
                      : "border-border"
                  )}
                >
                  {pkg.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gold text-charcoal text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
                        <Star className="h-3 w-3 fill-current" />
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-serif font-bold text-foreground mb-2">
                      {pkg.name}
                    </h3>
                    <div className="text-3xl font-bold text-gold">{pkg.price}</div>
                    <div className="text-sm text-muted-foreground">{pkg.priceNote}</div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground text-center mb-6">
                    {pkg.description}
                  </p>
                  
                  <ul className="space-y-3 flex-1 mb-6">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-gold flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    asChild 
                    className={cn(
                      "w-full",
                      pkg.popular 
                        ? "bg-gold hover:bg-gold-dark text-charcoal" 
                        : "bg-charcoal hover:bg-charcoal/90 text-cream"
                    )}
                  >
                    <a 
                      href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="mr-2 h-4 w-4" />
                      Order on WhatsApp
                    </a>
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-gold text-sm font-semibold tracking-wider uppercase">
                Customize Further
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-3 mb-4">
                Optional Add-Ons
              </h2>
              <p className="text-muted-foreground text-lg">
                Enhance any package with these popular additions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {addOns.map((addon) => (
                <div 
                  key={addon.name}
                  className="flex items-center justify-between p-4 bg-card rounded-xl border border-border"
                >
                  <span className="font-medium">{addon.name}</span>
                  <span className="text-gold font-semibold">{addon.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
              Bedroom Inspiration
            </h2>
            <p className="text-muted-foreground text-lg">
              See how our packages transform bedrooms across Mpumalanga and Gauteng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src="/images/hero-bedroom.jpg"
                alt="Premium bedroom package installation"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src="/images/headboard-detail.jpg"
                alt="Button-tufted headboard detail"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src="/images/hero-bedroom.jpg"
                alt="Luxury bedroom suite"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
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
              Not Sure Which Package to Choose?
            </h2>
            <p className="text-cream/70 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
              Chat with us on WhatsApp and we&apos;ll help you find the perfect package for your bedroom and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
                <a 
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi Mbali Custom Furniture! I need help choosing a bedroom package. Can you advise?")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Get Package Advice
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10">
                <Link href="/bed-size-guide">
                  View Bed Size Guide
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
