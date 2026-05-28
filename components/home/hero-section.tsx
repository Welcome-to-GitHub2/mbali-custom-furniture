import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Sparkles } from "lucide-react"

export function HeroSection() {
  const whatsappNumber = "27762094654"
  const whatsappMessage = encodeURIComponent("Hi Mbali Custom Furniture! I'm interested in ordering custom furniture. Can you help me?")

  return (
    <section className="relative min-h-screen flex items-center pt-20" aria-label="Hero">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bedroom.jpg"
          alt="Luxurious bedroom with custom upholstered headboard by Mbali Custom Furniture"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/20 backdrop-blur-sm rounded-full text-gold text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            Premium Custom Furniture
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-cream leading-tight mb-6 text-balance">
            Custom Luxury Furniture Made For Your Space
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-cream/80 leading-relaxed mb-8 max-w-2xl text-pretty">
            Custom headboards, wardrobes, couches, TV stands and bedroom packages crafted for stylish modern homes. Serving KwaMhlanga, Mpumalanga, Pretoria and Gauteng.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-gold-dark text-charcoal font-semibold text-base px-8 py-6"
            >
              <Link href="/design-studio">
                <Sparkles className="mr-2 h-5 w-5" />
                Design Your Own Furniture
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-cream/30 text-cream hover:bg-cream/10 font-semibold text-base px-8 py-6"
            >
              <a
                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Order on WhatsApp
              </a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-cream/20">
            <div className="flex flex-wrap gap-8">
              <div>
                <div className="text-3xl font-serif font-bold text-gold">120+</div>
                <div className="text-sm text-cream/60">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-gold">5+</div>
                <div className="text-sm text-cream/60">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-bold text-gold">100%</div>
                <div className="text-sm text-cream/60">Custom Made</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-cream/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cream/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
