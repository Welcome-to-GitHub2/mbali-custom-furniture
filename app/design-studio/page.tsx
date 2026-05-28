import type { Metadata } from "next"
import { DesignStudio } from "@/components/design-studio/design-studio"

export const metadata: Metadata = {
  title: "Design Studio | Create Your Custom Furniture",
  description: "Design your own custom headboard or couch with our interactive configurator. Choose size, style, fabric, color, and more. Get an instant quote and order via WhatsApp.",
  keywords: [
    "custom headboard designer",
    "design your own couch",
    "furniture configurator",
    "custom furniture KwaMhlanga",
    "bespoke headboard Mpumalanga",
    "custom sofa builder Pretoria",
  ],
  openGraph: {
    title: "Design Studio | Mbali Custom Furniture & Interiors",
    description: "Design your own custom headboard or couch with our interactive configurator. Choose size, style, fabric, color, and more.",
    url: "https://mbalicustomfurniture.co.za/design-studio",
  },
}

export default function DesignStudioPage() {
  return (
    <main className="pt-20">
      <DesignStudio />
    </main>
  )
}
