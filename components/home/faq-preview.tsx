"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long does it take to make custom furniture?",
    answer: "Production time varies depending on the complexity of your order. Headboards typically take 5-10 working days, while couches and wardrobes may take 2-4 weeks. We&apos;ll give you an accurate timeline when you receive your quote.",
  },
  {
    question: "What areas do you deliver to?",
    answer: "We deliver throughout Mpumalanga (KwaMhlanga, Siyabuswa, Bronkhorstspruit) and Gauteng (Pretoria, Centurion, Midrand, Johannesburg). We also consider long-distance deliveries — just ask us!",
  },
  {
    question: "Can I choose my own fabric and color?",
    answer: "Absolutely! All our furniture is fully customizable. Choose from velvet, suede, linen, or leather-look fabrics in a wide range of colors. You can even bring your own fabric or request a custom color match.",
  },
  {
    question: "Do you offer installation?",
    answer: "Yes! We provide professional delivery and installation for all our furniture. Our team will set everything up at your home and ensure you&apos;re completely satisfied before we leave.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept EFT bank transfers, cash payments, and we offer layaway options for larger orders. A 50% deposit is required to start production, with the balance due before delivery.",
  },
]

export function FAQPreview() {
  return (
    <section className="py-20 lg:py-28 bg-cream" aria-labelledby="faq-heading">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Got Questions?
            </span>
            <h2 id="faq-heading" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Quick answers to common questions about our custom furniture and services.
            </p>
          </div>

          {/* FAQ Accordion */}
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-gold/30"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-gold py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* CTA */}
          <div className="text-center mt-10">
            <p className="text-muted-foreground mb-4">
              Still have questions? We&apos;re here to help!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
                <a
                  href="https://wa.me/27762094654?text=Hi%20Mbali%20Custom%20Furniture!%20I%20have%20a%20question."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">
                  Contact Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
