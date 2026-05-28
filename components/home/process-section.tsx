import { MessageCircle, Palette, Hammer, Truck } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Get in Touch",
    description: "Reach out via WhatsApp or our contact form. Share your vision, measurements, and any inspiration images.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Design & Quote",
    description: "We&apos;ll help you finalize the design, materials, and colors. You&apos;ll receive a detailed quote with no hidden costs.",
  },
  {
    number: "03",
    icon: Hammer,
    title: "Crafting",
    description: "Our skilled team brings your furniture to life with precision and care. We keep you updated on progress.",
  },
  {
    number: "04",
    icon: Truck,
    title: "Delivery & Setup",
    description: "We deliver and install your furniture at your home, ensuring everything is perfect before we leave.",
  },
]

export function ProcessSection() {
  return (
    <section className="py-20 lg:py-28 bg-charcoal text-cream" aria-labelledby="process-heading">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">
            How It Works
          </span>
          <h2 id="process-heading" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-cream mt-3 mb-4 text-balance">
            Your Journey to Custom Furniture
          </h2>
          <p className="text-cream/70 text-lg leading-relaxed">
            From first message to final installation — we make the process simple and enjoyable.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-full h-px bg-gold/30" />
              )}
              
              <div className="relative">
                {/* Number Badge */}
                <div className="text-6xl font-serif font-bold text-gold/20 absolute -top-4 -left-2">
                  {step.number}
                </div>
                
                {/* Icon */}
                <div className="relative w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mb-6">
                  <step.icon className="h-8 w-8 text-gold" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-serif font-semibold text-cream mb-3">
                  {step.title}
                </h3>
                <p className="text-cream/60 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
