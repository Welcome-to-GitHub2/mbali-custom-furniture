"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Ruler, Info, ArrowRight } from "lucide-react"

const bedSizes = [
  {
    name: "Single",
    dimensions: "92cm x 188cm",
    inches: "36\" x 74\"",
    description: "Perfect for children&apos;s rooms or compact guest bedrooms.",
    headboardWidth: "100cm - 110cm",
    idealFor: ["Children", "Single sleepers", "Small rooms"]
  },
  {
    name: "Three-Quarter",
    dimensions: "107cm x 188cm",
    inches: "42\" x 74\"",
    description: "A South African favorite, offering more space than a single.",
    headboardWidth: "115cm - 125cm",
    idealFor: ["Teenagers", "Single adults", "Guest rooms"]
  },
  {
    name: "Double",
    dimensions: "137cm x 188cm",
    inches: "54\" x 74\"",
    description: "Suitable for couples who like to sleep close together.",
    headboardWidth: "145cm - 155cm",
    idealFor: ["Couples", "Average bedrooms", "Budget-conscious"]
  },
  {
    name: "Queen",
    dimensions: "152cm x 188cm",
    inches: "60\" x 74\"",
    description: "The most popular size for couples, offering comfort and space.",
    headboardWidth: "160cm - 170cm",
    idealFor: ["Couples", "Master bedrooms", "Best seller"]
  },
  {
    name: "King",
    dimensions: "183cm x 188cm",
    inches: "72\" x 74\"",
    description: "Luxury space for couples, great for families with young children.",
    headboardWidth: "190cm - 200cm",
    idealFor: ["Couples wanting space", "Co-sleeping families", "Large rooms"]
  },
  {
    name: "Super King",
    dimensions: "200cm x 200cm",
    inches: "79\" x 79\"",
    description: "Ultimate luxury with maximum sleeping space.",
    headboardWidth: "210cm - 220cm",
    idealFor: ["Maximum comfort", "Luxury suites", "Spacious bedrooms"]
  }
]

const measurementTips = [
  {
    title: "Measure Your Room",
    description: "Allow at least 60cm on each side of the bed for walking space. Consider door swings and furniture placement."
  },
  {
    title: "Height Considerations",
    description: "Standard headboard heights range from 100cm to 150cm. Taller designs (up to 200cm) create a dramatic focal point."
  },
  {
    title: "Base Compatibility",
    description: "Our headboards fit standard South African bed bases. For custom base sizes, please contact us with exact dimensions."
  },
  {
    title: "Wall Width",
    description: "Ensure your wall can accommodate the headboard width. Consider bedside tables and space for curtains."
  }
]

export default function BedSizeGuidePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Reference Guide</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mt-4 mb-6 text-balance">
              South African Bed Size Guide
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Not sure what size headboard you need? Our comprehensive guide covers all 
              standard South African bed sizes to help you make the perfect choice.
            </p>
          </div>
        </div>
      </section>

      {/* Size Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bedSizes.map((size) => (
              <Card key={size.name} className="border-border/50 hover:border-primary/50 transition-colors">
                <CardHeader className="pb-4">
                  <CardTitle className="font-serif text-2xl text-foreground flex items-center justify-between">
                    {size.name}
                    <span className="text-sm font-sans text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {size.dimensions}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{size.description}</p>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Ruler className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">Imperial:</span>
                      <span className="text-foreground">{size.inches}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Ruler className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">Headboard Width:</span>
                      <span className="text-foreground">{size.headboardWidth}</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-2">Ideal for:</p>
                    <div className="flex flex-wrap gap-2">
                      {size.idealFor.map((item) => (
                        <span 
                          key={item} 
                          className="text-xs bg-secondary text-foreground px-2 py-1 rounded"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Comparison */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Visual Guide</span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-4">
              Size Comparison
            </h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end justify-center gap-4 h-64">
              {bedSizes.map((size, index) => {
                const widths = [92, 107, 137, 152, 183, 200]
                const maxWidth = 200
                const scale = (widths[index] / maxWidth) * 100
                return (
                  <div key={size.name} className="flex flex-col items-center">
                    <div 
                      className="bg-primary/20 border-2 border-primary rounded-t-lg flex items-end justify-center transition-all hover:bg-primary/30"
                      style={{ 
                        width: `${scale * 0.8}px`, 
                        height: `${scale * 0.9}px`,
                        minWidth: '40px'
                      }}
                    >
                      <span className="text-xs text-primary font-medium pb-2 hidden md:block">
                        {widths[index]}cm
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground mt-2 text-center">
                      {size.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Measurement Tips */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Helpful Tips</span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-4">
              Measuring for Your Headboard
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {measurementTips.map((tip) => (
              <div key={tip.title} className="flex gap-4 p-6 bg-secondary/30 rounded-lg">
                <Info className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-lg text-foreground mb-2">{tip.title}</h3>
                  <p className="text-sm text-muted-foreground">{tip.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            Ready to Design Your Headboard?
          </h2>
          <p className="text-background/80 max-w-2xl mx-auto mb-8">
            Now that you know your size, use our interactive Design Studio to create 
            your perfect headboard, or browse our ready-made collection.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/design-studio">
                Design Your Own
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10">
              <Link href="/headboards">View Headboards</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
