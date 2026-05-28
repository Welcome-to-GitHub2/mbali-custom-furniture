import Link from "next/link"
import { MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const serviceAreas = [
  {
    region: "Mpumalanga",
    areas: ["KwaMhlanga", "Siyabuswa", "Bronkhorstspruit", "Cullinan"],
    highlight: true,
  },
  {
    region: "Gauteng - Pretoria",
    areas: ["Pretoria CBD", "Mamelodi", "Atteridgeville", "Soshanguve"],
    highlight: false,
  },
  {
    region: "Gauteng - Centurion & Midrand",
    areas: ["Centurion", "Midrand", "Irene", "Rooihuiskraal"],
    highlight: false,
  },
  {
    region: "Gauteng - Johannesburg",
    areas: ["Johannesburg", "Soweto", "Sandton", "Roodepoort"],
    highlight: false,
  },
]

export function ServiceAreasPreview() {
  return (
    <section className="py-20 lg:py-28 bg-background" aria-labelledby="service-areas-heading">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-gold text-sm font-semibold tracking-wider uppercase">
              Delivery Areas
            </span>
            <h2 id="service-areas-heading" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
              We Deliver Across Mpumalanga & Gauteng
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Based in KwaMhlanga, we proudly serve customers throughout Mpumalanga and Gauteng. From Pretoria to Johannesburg, we bring premium custom furniture right to your doorstep.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="bg-gold hover:bg-gold-dark text-charcoal font-semibold">
                <Link href="/service-areas">
                  View All Service Areas
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">
                  Check Your Area
                </Link>
              </Button>
            </div>
          </div>

          {/* Areas Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {serviceAreas.map((region) => (
              <div
                key={region.region}
                className={`p-6 rounded-xl border ${
                  region.highlight 
                    ? "bg-gold/10 border-gold/30" 
                    : "bg-card border-border"
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className={`h-5 w-5 ${region.highlight ? "text-gold" : "text-muted-foreground"}`} />
                  <h3 className="font-semibold text-foreground">
                    {region.region}
                  </h3>
                </div>
                <ul className="space-y-1">
                  {region.areas.map((area) => (
                    <li key={area} className="text-sm text-muted-foreground">
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
