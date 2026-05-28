import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Thandi Mokoena",
    location: "Pretoria, Gauteng",
    rating: 5,
    text: "My bedroom has been completely transformed! The velvet headboard is absolutely stunning — exactly what I wanted. The team was professional and delivery was on time. Highly recommend!",
    product: "Queen Size Button-Tufted Headboard",
  },
  {
    name: "Sipho Ndlovu",
    location: "KwaMhlanga, Mpumalanga",
    rating: 5,
    text: "We ordered a custom L-shape couch for our Airbnb property. Our guests always comment on how comfortable and stylish it is. Great quality at a fair price.",
    product: "L-Shape Corner Sofa",
  },
  {
    name: "Nomsa Williams",
    location: "Centurion, Gauteng",
    rating: 5,
    text: "The whole bedroom package exceeded our expectations. From the headboard to the matching pedestals — everything was beautifully made. Communication via WhatsApp was so convenient!",
    product: "Premium Bedroom Package",
  },
  {
    name: "David Mabaso",
    location: "Midrand, Gauteng",
    rating: 5,
    text: "Our custom wardrobe fits perfectly in our master bedroom. The sliding doors work smoothly and the interior organization is exactly what we needed. Professional installation too!",
    product: "Built-in Sliding Door Wardrobe",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28 bg-cream" aria-labelledby="testimonials-heading">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold text-sm font-semibold tracking-wider uppercase">
            Customer Stories
          </span>
          <h2 id="testimonials-heading" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Real feedback from homeowners across Mpumalanga and Gauteng who trusted us with their furniture dreams.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-card rounded-2xl p-8 border border-border hover:border-gold/30 hover:shadow-lg transition-all duration-300"
            >
              {/* Quote Icon */}
              <Quote className="h-10 w-10 text-gold/20 mb-4" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              
              {/* Text */}
              <p className="text-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              
              {/* Author */}
              <div className="pt-4 border-t border-border">
                <div className="font-semibold text-foreground">
                  {testimonial.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {testimonial.location}
                </div>
                <div className="text-sm text-gold mt-1">
                  {testimonial.product}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
