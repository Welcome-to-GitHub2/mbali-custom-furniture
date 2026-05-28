import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sparkles, MessageCircle } from "lucide-react"

export function CTASection() {
  const whatsappNumber = "27762094654"
  const whatsappMessage = encodeURIComponent("Hi Mbali Custom Furniture! I'm ready to order custom furniture. Can you help me get started?")

  return (
    <section className="py-20 lg:py-28 bg-charcoal relative overflow-hidden" aria-label="Call to action">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/20 rounded-full text-gold text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            Start Your Project Today
          </div>

          {/* Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-cream leading-tight mb-6 text-balance">
            Ready to Transform Your Home?
          </h2>

          {/* Description */}
          <p className="text-lg sm:text-xl text-cream/70 leading-relaxed mb-10 max-w-2xl mx-auto">
            Let&apos;s create furniture that&apos;s uniquely yours. Design your perfect piece online or chat with us directly on WhatsApp.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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

          {/* Trust Note */}
          <p className="mt-8 text-cream/50 text-sm">
            No obligation quote • Fast response • Professional service
          </p>
        </div>
      </div>
    </section>
  )
}
