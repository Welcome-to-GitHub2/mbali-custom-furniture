import { HeroSection } from "@/components/home/hero-section"
import { CategoryHighlights } from "@/components/home/category-highlights"
import { FeaturedGallery } from "@/components/home/featured-gallery"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { ProcessSection } from "@/components/home/process-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { ServiceAreasPreview } from "@/components/home/service-areas-preview"
import { FAQPreview } from "@/components/home/faq-preview"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryHighlights />
      <FeaturedGallery />
      <WhyChooseUs />
      <ProcessSection />
      <TestimonialsSection />
      <ServiceAreasPreview />
      <FAQPreview />
      <CTASection />
    </>
  )
}
