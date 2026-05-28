import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Sparkles, ArrowRight, Check } from "lucide-react"

export const metadata: Metadata = {
  title: "Custom Headboards | Upholstered Headboards in Velvet, Suede & More",
  description: "Premium custom-made upholstered headboards in velvet, suede, linen, and leather-look fabrics. Button-tufted, panel, winged, and modern styles. Serving KwaMhlanga, Pretoria, Centurion & Johannesburg.",
  keywords: [
    "custom headboards KwaMhlanga",
    "upholstered headboards Mpumalanga",
    "velvet headboards Pretoria",
    "button tufted headboards South Africa",
    "custom bed headboards Gauteng",
    "luxury headboards Centurion",
  ],
  openGraph: {
    title: "Custom Headboards | Mbali Custom Furniture & Interiors",
    description: "Premium custom-made upholstered headboards. Design your perfect headboard with our interactive configurator.",
    url: "https://mbalicustomfurniture.co.za/headboards",
  },
}

const headboardStyles = [
  {
    name: "Button-Tufted",
    description: "Classic deep button tufting for a timeless, luxurious look",
    image: "/images/headboard-detail.jpg",
  },
  {
    name: "Vertical Panels",
    description: "Modern vertical channel panels for a sleek, contemporary feel",
    image: "/images/hero-bedroom.jpg",
  },
  {
    name: "Winged Sides",
    description: "Elegant winged design that wraps around for a cozy, enclosed feel",
    image: "/images/headboard-detail.jpg",
  },
  {
    name: "Plain Modern",
    description: "Clean, minimalist design perfect for modern bedrooms",
    image: "/images/hero-bedroom.jpg",
  },
]

const fabrics = [
  { name: "Velvet", description: "Soft, luxurious, and available in rich colors" },
  { name: "Suede", description: "Durable with a sophisticated matte finish" },
  { name: "Linen", description: "Breathable, natural texture for a relaxed look" },
  { name: "Leather-Look", description: "Easy-care luxury with a premium feel" },
]

const features = [
  "Custom sizes for any bed (Single to King)",
  "Choose your height: Standard, Tall, or Extra Tall",
  "Wide range of colors and fabrics",
  "Matching pedestals and benches available",
  "Professional delivery and installation",
]

export default function HeadboardsPage() {
  const whatsappNumber = "27762094654"
  const whatsappMessage = encodeURIComponent("Hi Mbali Custom Furniture! I'm interested in a custom headboard. Can you help me?")

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-28 bg-charcoal text-cream overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/headboard-detail.jpg"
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
              Custom Upholstered Headboards
            </h1>
            <p className="text-lg text-cream/70 leading-relaxed mb-8 max-w-2xl">
              Transform your bedroom with a stunning custom headboard. Choose from button-tufted, panel, winged, and modern styles in premium fabrics like velvet, suede, and linen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
                <Link href="/design-studio">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Design Your Headboard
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

      {/* Styles Gallery */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Styles
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-3 mb-4">
              Popular Headboard Styles
            </h2>
            <p className="text-muted-foreground text-lg">
              From classic button-tufted to sleek modern panels, find the perfect style for your bedroom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {headboardStyles.map((style) => (
              <div key={style.name} className="group relative overflow-hidden rounded-2xl aspect-[4/3]">
                <Image
                  src={style.image}
                  alt={`${style.name} headboard style`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <h3 className="text-2xl font-serif font-bold text-cream mb-2">
                    {style.name}
                  </h3>
                  <p className="text-cream/70">{style.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fabrics Section */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-gold text-sm font-semibold tracking-wider uppercase">
                Premium Materials
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mt-3 mb-6">
                Choose Your Fabric
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                We use only high-quality upholstery fabrics that look stunning and stand the test of time. Each fabric is available in a wide range of colors.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fabrics.map((fabric) => (
                  <div key={fabric.name} className="p-4 bg-card rounded-xl border border-border">
                    <h3 className="font-semibold text-foreground mb-1">{fabric.name}</h3>
                    <p className="text-sm text-muted-foreground">{fabric.description}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src="/images/headboard-detail.jpg"
                alt="Premium fabric close-up"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features & CTA */}
      <section className="py-20 lg:py-28 bg-charcoal text-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-gold text-sm font-semibold tracking-wider uppercase">
                Why Choose Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-cream mt-3 mb-6">
                Every Headboard is Made Just for You
              </h2>
              <ul className="space-y-4 mb-8">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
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
                    Design Your Headboard
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10">
                  <Link href="/bed-size-guide">
                    Bed Size Guide
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/hero-bedroom.jpg"
                alt="Custom headboard in elegant bedroom"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
