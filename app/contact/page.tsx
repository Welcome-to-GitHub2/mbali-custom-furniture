"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  CheckCircle2
} from "lucide-react"

const contactMethods = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Quickest response",
    value: "+27695535226",
    action: "https://wa.me/27695535226",
    primary: true
  },
  {
    icon: Phone,
    title: "Phone",
    description: "Mon-Fri, 7am-5pm",
    value: "+27695535226",
    action: "tel:+27695535226"
  },
  {
    icon: Mail,
    title: "Email",
    description: "We reply within 24hrs",
    value: "mbalicustomfurnitureninterior@gmail.com",
    action: "mailto:mbalicustomfurnitureninterior@gmail.com"
  },
  {
    icon: MapPin,
    title: "Workshop",
    description: "By appointment only",
    value: "Johannesburg, Gauteng",
    action: "#"
  }
]

const businessHours = [
  { day: "Monday - Friday", hours: "7:00 AM - 5:00 PM" },
  { day: "Saturday", hours: "7:00 AM - 1:00 PM" },
  { day: "Sunday", hours: "Closed" }
]

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setFormSubmitted(true)
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary font-medium tracking-wider uppercase text-sm">Get in Touch</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mt-4 mb-6 text-balance">
              Let&apos;s Create Something Beautiful
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Have a question or ready to start your custom furniture project? 
              We&apos;d love to hear from you. Reach out through any of our channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((method) => (
              <a
                key={method.title}
                href={method.action}
                target={method.action.startsWith("http") ? "_blank" : undefined}
                rel={method.action.startsWith("http") ? "noopener noreferrer" : undefined}
                className="block"
              >
                <Card className={`border-border/50 hover:border-primary/50 transition-colors h-full ${method.primary ? 'bg-primary/5 border-primary/30' : 'bg-card'}`}>
                  <CardContent className="p-6 text-center">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${method.primary ? 'bg-[#25D366]/20' : 'bg-primary/10'}`}>
                      <method.icon className={`w-6 h-6 ${method.primary ? 'text-[#25D366]' : 'text-primary'}`} />
                    </div>
                    <h3 className="font-serif text-lg text-foreground mb-1">{method.title}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{method.description}</p>
                    <p className="text-sm text-foreground font-medium">{method.value}</p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Form */}
            <div>
              <h2 className="font-serif text-2xl text-foreground mb-6">Send Us a Message</h2>
              {formSubmitted ? (
                <Card className="border-primary/30 bg-primary/5">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-serif text-xl text-foreground mb-2">Message Sent!</h3>
                    <p className="text-muted-foreground mb-6">
                      Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                    </p>
                    <Button onClick={() => setFormSubmitted(false)} variant="outline">
                      Send Another Message
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-border/50">
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input id="firstName" required placeholder="Your first name" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input id="lastName" required placeholder="Your last name" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" required placeholder="your@email.com" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone (Optional)</Label>
                        <Input id="phone" type="tel" placeholder="+27 12 345 6789" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Input id="subject" required placeholder="What is this about?" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea 
                          id="message" 
                          required 
                          placeholder="Tell us about your project or question..."
                          rows={5}
                        />
                      </div>
                      <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-2xl text-foreground mb-6">Business Hours</h2>
                <Card className="border-border/50">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Clock className="w-5 h-5 text-primary mt-1" />
                      <div className="space-y-3 flex-1">
                        {businessHours.map((item) => (
                          <div key={item.day} className="flex justify-between">
                            <span className="text-muted-foreground">{item.day}</span>
                            <span className="text-foreground font-medium">{item.hours}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground mb-6">Quick Response</h2>
                <Card className="border-[#25D366]/30 bg-[#25D366]/5">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <MessageCircle className="w-6 h-6 text-[#25D366] flex-shrink-0" />
                      <div>
                        <h3 className="font-medium text-foreground mb-2">Prefer WhatsApp?</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          For the fastest response, send us a message on WhatsApp. 
                          We typically reply within minutes during business hours.
                        </p>
                        <Button asChild className="bg-[#25D366] hover:bg-[#128C7E] text-white">
                          <a 
                            href="https://wa.me/27695535226?text=Hi%20MBALI!%20I%20have%20a%20question." 
                            target="_blank" 
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Chat on WhatsApp
                          </a>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h2 className="font-serif text-2xl text-foreground mb-6">FAQ</h2>
                <div className="space-y-4">
                  <div className="bg-card border border-border/50 rounded-lg p-4">
                    <h4 className="font-medium text-foreground mb-1">How long does custom furniture take?</h4>
                    <p className="text-sm text-muted-foreground">
                      Most custom pieces are completed within 2-4 weeks, depending on complexity.
                    </p>
                  </div>
                  <div className="bg-card border border-border/50 rounded-lg p-4">
                    <h4 className="font-medium text-foreground mb-1">Do you offer payment plans?</h4>
                    <p className="text-sm text-muted-foreground">
                      Yes! We offer layby and payment plan options on orders over R5,000.
                    </p>
                  </div>
                  <div className="bg-card border border-border/50 rounded-lg p-4">
                    <h4 className="font-medium text-foreground mb-1">Can I visit your workshop?</h4>
                    <p className="text-sm text-muted-foreground">
                      Absolutely! Visits are by appointment only. Contact us to schedule.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl mb-6">
            Ready to Start Designing?
          </h2>
          <p className="text-background/80 max-w-2xl mx-auto mb-8">
            Use our interactive Design Studio to visualize your custom headboard or couch, 
            then get an instant quote.
          </p>
          <Button asChild size="lg" variant="secondary">
            <Link href="/design-studio">Open Design Studio</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
