"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Award, Heart, Users, Sparkles } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 text-balance">
              Crafting Dreams Into Reality
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At MBALI Custom Furniture & Interiors, we believe that every home deserves furniture 
              that tells a story. Based in Johannesburg, we specialize in creating bespoke pieces 
              that transform houses into homes.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <Image
                src="/images/hero-bedroom.jpg"
                alt="MBALI workshop craftsmanship"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-primary font-medium tracking-wider uppercase text-sm">Our Story</span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-4 mb-6">
                A Passion for Perfect Spaces
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  MBALI was born from a simple belief: that custom furniture should be accessible 
                  to everyone who dreams of a beautiful home. Our journey began in the heart of 
                  Johannesburg, where traditional craftsmanship meets contemporary design.
                </p>
                <p>
                  Every piece we create is a collaboration between our skilled artisans and you. 
                  We take the time to understand your vision, your space, and your lifestyle, 
                  ensuring that each creation is as unique as the home it will grace.
                </p>
                <p>
                  From luxurious upholstered headboards to elegant custom couches, we bring 
                  decades of expertise to every stitch, every seam, and every detail.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Our Values</span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-4">
              What Drives Us
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Quality First",
                description: "We use only premium materials and time-honored techniques to ensure lasting beauty."
              },
              {
                icon: Heart,
                title: "Customer Love",
                description: "Your satisfaction is our priority. We work closely with you at every step."
              },
              {
                icon: Users,
                title: "Local Expertise",
                description: "Proudly South African, supporting local artisans and communities."
              },
              {
                icon: Sparkles,
                title: "Innovation",
                description: "Blending traditional craftsmanship with modern design sensibilities."
              }
            ].map((value) => (
              <div key={value.title} className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Our Promise</span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mt-4 mb-6">
              The MBALI Difference
            </h2>
            <p className="text-muted-foreground">
              When you choose MBALI, you&apos;re not just buying furniture. You&apos;re investing in 
              pieces that will become part of your family&apos;s story for generations to come.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Consultation",
                description: "Free design consultations to understand your vision and requirements."
              },
              {
                title: "Customization",
                description: "Every piece tailored to your exact specifications, style, and space."
              },
              {
                title: "Delivery",
                description: "Professional delivery and installation across Gauteng and beyond."
              }
            ].map((item, index) => (
              <div key={item.title} className="bg-secondary/30 rounded-lg p-8 text-center">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 font-serif text-xl">
                  {index + 1}
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            Ready to Create Something Beautiful?
          </h2>
          <p className="text-background/80 max-w-2xl mx-auto mb-8">
            Let&apos;s discuss your vision and bring it to life with custom furniture 
            that perfectly fits your space and style.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/contact">Get in Touch</Link>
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
