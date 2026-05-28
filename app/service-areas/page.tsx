"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Truck, Clock, CheckCircle2, MessageCircle } from "lucide-react"

const primaryAreas = [
  "Sandton", "Randburg", "Fourways", "Midrand", "Centurion",
  "Pretoria", "Rosebank", "Bryanston", "Bedfordview", "Boksburg"
]

const secondaryAreas = [
  "Kempton Park", "Benoni", "Germiston", "Alberton", "Edenvale",
  "Roodepoort", "Krugersdorp", "Soweto", "Johannesburg CBD", "Northcliff"
]

const extendedAreas = [
  "Hartbeespoort", "Rustenburg", "Polokwane", "Nelspruit", "Witbank",
  "Vereeniging", "Vanderbijlpark", "Potchefstroom", "Klerksdorp", "Bloemfontein"
]

const deliveryInfo = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Complimentary delivery within 50km of our Johannesburg workshop on orders over R5,000."
  },
  {
    icon: Clock,
    title: "Delivery Times",
    description: "Standard delivery within 3-5 business days after production. Express options available."
  },
  {
    icon: MapPin,
    title: "Installation",
    description: "Professional installation included. We ensure everything is perfect before we leave."
  }
]

export default function ServiceAreasPage() {
  const whatsappLink = "https://wa.me/27695535226?text=Hi%20MBALI!%20I'd%20like%20to%20check%20if%20you%20deliver%20to%20my%20area."

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Delivery Coverage</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mt-4 mb-6 text-balance">
              Areas We Serve
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Based in Johannesburg, we deliver custom furniture across Gauteng and 
              surrounding provinces. Check if we service your area below.
            </p>
          </div>
        </div>
      </section>

      {/* Delivery Info Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {deliveryInfo.map((info) => (
              <Card key={info.title} className="border-border/50 bg-card">
                <CardContent className="p-6 text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl text-foreground mb-2">{info.title}</h3>
                  <p className="text-sm text-muted-foreground">{info.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Primary Service Areas */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-3 h-3 bg-primary rounded-full" />
              <h2 className="font-serif text-2xl text-foreground">Primary Service Areas</h2>
              <span className="text-sm text-primary bg-primary/10 px-3 py-1 rounded-full">Free Delivery</span>
            </div>
            <p className="text-muted-foreground mb-6">
              These areas receive free delivery and installation on qualifying orders:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {primaryAreas.map((area) => (
                <div 
                  key={area} 
                  className="flex items-center gap-2 bg-card p-3 rounded-lg border border-border/50"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-foreground">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Areas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-3 h-3 bg-muted-foreground rounded-full" />
              <h2 className="font-serif text-2xl text-foreground">Greater Gauteng</h2>
              <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full">Delivery Fee Applies</span>
            </div>
            <p className="text-muted-foreground mb-6">
              We deliver to these areas with a nominal delivery fee based on distance:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {secondaryAreas.map((area) => (
                <div 
                  key={area} 
                  className="flex items-center gap-2 bg-secondary/50 p-3 rounded-lg"
                >
                  <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm text-foreground">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Extended Areas */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-3 h-3 bg-border rounded-full" />
              <h2 className="font-serif text-2xl text-foreground">Extended Delivery</h2>
              <span className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full">Quote on Request</span>
            </div>
            <p className="text-muted-foreground mb-6">
              We can arrange delivery to these and other areas - contact us for a custom quote:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {extendedAreas.map((area) => (
                <div 
                  key={area} 
                  className="flex items-center gap-2 bg-card p-3 rounded-lg border border-border/30"
                >
                  <Truck className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nationwide */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-2xl text-foreground mb-4">Don&apos;t See Your Area?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              We regularly deliver to Cape Town, Durban, and other major cities across South Africa. 
              For nationwide delivery quotes, please contact us with your location details.
            </p>
            <Button asChild className="bg-[#25D366] hover:bg-[#128C7E] text-white">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5 mr-2" />
                Check Delivery to Your Area
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-background/80 max-w-2xl mx-auto mb-8">
            Browse our collection or design your own custom furniture. 
            We&apos;ll take care of delivery and installation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/headboards">Shop Headboards</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10">
              <Link href="/design-studio">Design Your Own</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
