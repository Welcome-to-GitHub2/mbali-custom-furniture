"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Ruler, Palette, Truck, CheckCircle2, ArrowRight } from "lucide-react"

const processSteps = [
  {
    icon: MessageCircle,
    title: "1. Initial Consultation",
    description: "Share your vision with us via WhatsApp or phone. Send photos of your space, Pinterest inspiration, or just describe what you have in mind. We&apos;ll discuss your style preferences, functional needs, and budget."
  },
  {
    icon: Ruler,
    title: "2. Measurements & Design",
    description: "We&apos;ll guide you through taking accurate measurements or arrange a home visit for complex projects. Our team creates a detailed design proposal with dimensions, materials, and pricing."
  },
  {
    icon: Palette,
    title: "3. Material Selection",
    description: "Choose from our extensive range of premium fabrics, leathers, and finishes. We can send fabric samples to your door so you can see how they look in your space."
  },
  {
    icon: CheckCircle2,
    title: "4. Approval & Production",
    description: "Once you approve the design and pay your deposit, production begins. We keep you updated throughout the 2-4 week crafting process with progress photos."
  },
  {
    icon: Truck,
    title: "5. Delivery & Installation",
    description: "Your furniture is carefully delivered and installed in your home. We ensure everything is perfect before we leave, and provide care instructions for your new pieces."
  }
]

const customOptions = [
  {
    title: "Custom Headboards",
    description: "Any size, any style, any fabric. From minimalist designs to elaborate tufted masterpieces.",
    features: ["All bed sizes", "100+ fabric options", "Custom heights", "Integrated lighting available"]
  },
  {
    title: "Bespoke Couches",
    description: "Sofas designed around your living space, lifestyle, and comfort preferences.",
    features: ["L-shapes & sectionals", "Sleeper options", "Pet-friendly fabrics", "Custom dimensions"]
  },
  {
    title: "Built-In Wardrobes",
    description: "Maximize your storage with custom wardrobes designed for your exact space.",
    features: ["Sliding or hinged doors", "Interior organization", "Lighting systems", "Mirror finishes"]
  },
  {
    title: "Bedroom Packages",
    description: "Complete bedroom sets with coordinated headboard, pedestals, and storage.",
    features: ["Matching pieces", "Bundle savings", "Coordinated finishes", "Full room design"]
  }
]

export default function CustomOrdersPage() {
  const whatsappLink = "https://wa.me/27123456789?text=Hi%20MBALI!%20I'm%20interested%20in%20a%20custom%20furniture%20piece."

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Custom Orders</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mt-4 mb-6 text-balance">
              Your Vision, Our Craft
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Can&apos;t find exactly what you&apos;re looking for? No problem. We specialize in 
              creating one-of-a-kind furniture pieces tailored to your exact specifications.
            </p>
            <Button asChild size="lg" className="bg-[#25D366] hover:bg-[#128C7E] text-white">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" />
                Start Your Custom Order
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">How It Works</span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-4">
              Our Custom Order Process
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            {processSteps.map((step, index) => (
              <div key={step.title} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="w-0.5 h-full bg-primary/20 mt-4" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="font-serif text-xl text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Can Create */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Possibilities</span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-4">
              What We Can Create For You
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {customOptions.map((option) => (
              <Card key={option.title} className="border-border/50 bg-card">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl text-foreground mb-3">{option.title}</h3>
                  <p className="text-muted-foreground mb-6">{option.description}</p>
                  <ul className="space-y-2">
                    {option.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Guide */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-primary font-medium tracking-wider uppercase text-sm">Pricing</span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-4 mb-6">
                Custom Order Pricing Guide
              </h2>
              <p className="text-muted-foreground">
                Every custom piece is unique, but here are starting prices to help you plan.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-serif text-xl text-foreground mb-4">Custom Headboards</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Single/Three-Quarter</span>
                    <span className="text-foreground font-medium">From R3,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Double</span>
                    <span className="text-foreground font-medium">From R4,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Queen</span>
                    <span className="text-foreground font-medium">From R5,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">King/Super King</span>
                    <span className="text-foreground font-medium">From R6,500</span>
                  </div>
                </div>
              </div>
              <div className="border border-border rounded-lg p-6">
                <h3 className="font-serif text-xl text-foreground mb-4">Custom Couches</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">2-Seater</span>
                    <span className="text-foreground font-medium">From R8,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">3-Seater</span>
                    <span className="text-foreground font-medium">From R12,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">L-Shape Sectional</span>
                    <span className="text-foreground font-medium">From R18,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">U-Shape Sectional</span>
                    <span className="text-foreground font-medium">From R25,000</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground mt-6">
              * Prices vary based on size, fabric selection, and design complexity. Contact us for an accurate quote.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            Ready to Start Your Custom Project?
          </h2>
          <p className="text-background/80 max-w-2xl mx-auto mb-8">
            Send us a message on WhatsApp with your ideas, and let&apos;s create something 
            beautiful together. No obligation, just a friendly chat about your vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-[#25D366] hover:bg-[#128C7E] text-white">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Us Now
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10">
              <Link href="/design-studio">
                Try Our Design Studio
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
