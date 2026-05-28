import { Shield, Ruler, Palette, Truck, Award, HeartHandshake } from "lucide-react"

const features = [
  {
    icon: Ruler,
    title: "100% Custom Made",
    description: "Every piece is built to your exact specifications — size, style, fabric, and color of your choice.",
  },
  {
    icon: Palette,
    title: "Premium Materials",
    description: "We use only high-quality fabrics including velvet, suede, linen, and premium leather-look materials.",
  },
  {
    icon: Award,
    title: "Expert Craftsmanship",
    description: "Our skilled artisans bring years of experience to every stitch, tuft, and finish.",
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    description: "We stand behind our work with warranties and after-sales support for peace of mind.",
  },
  {
    icon: Truck,
    title: "Delivery & Installation",
    description: "We deliver and install throughout Mpumalanga and Gauteng — hassle-free setup at your home.",
  },
  {
    icon: HeartHandshake,
    title: "Personal Service",
    description: "Direct communication via WhatsApp for quotes, updates, and support — we&apos;re always here for you.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-background" aria-labelledby="why-us-heading">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">
            Why Mbali
          </span>
          <h2 id="why-us-heading" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
            Why Choose Us
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            We&apos;re not just furniture makers — we&apos;re partners in creating your dream home.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-8 bg-card rounded-2xl border border-border hover:border-gold/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <feature.icon className="h-7 w-7 text-gold" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
