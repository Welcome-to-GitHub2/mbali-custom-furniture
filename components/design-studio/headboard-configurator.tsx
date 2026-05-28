"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { MessageCircle, Download, RotateCcw } from "lucide-react"
import { HeadboardPreview } from "./headboard-preview"
import { generateWhatsAppLink } from "@/components/whatsapp-button"

// Configuration options
const bedSizes = [
  { id: "single", name: "Single", dimensions: "91 x 188 cm", width: 91 },
  { id: "three-quarter", name: "Three Quarter", dimensions: "107 x 188 cm", width: 107 },
  { id: "double", name: "Double", dimensions: "137 x 188 cm", width: 137 },
  { id: "queen", name: "Queen", dimensions: "152 x 188 cm", width: 152 },
  { id: "king", name: "King", dimensions: "183 x 188 cm", width: 183 },
]

const headboardStyles = [
  { id: "plain-modern", name: "Plain Modern" },
  { id: "button-tufted", name: "Deep Button Tufting" },
  { id: "vertical-panels", name: "Vertical Panels" },
  { id: "geometric-panels", name: "Geometric Panels" },
  { id: "curved-top", name: "Curved Top" },
  { id: "winged-sides", name: "Winged Sides" },
  { id: "hotel-style", name: "Luxury Hotel Style" },
]

const heights = [
  { id: "standard", name: "Standard", cm: 120 },
  { id: "tall", name: "Tall", cm: 140 },
  { id: "extra-tall", name: "Extra Tall", cm: 160 },
]

const fabricTypes = [
  { id: "velvet", name: "Velvet" },
  { id: "suede", name: "Suede" },
  { id: "linen", name: "Linen" },
  { id: "leather-look", name: "Leather-Look" },
]

const colors = [
  { id: "cream", name: "Cream", hex: "#F5F5DC" },
  { id: "beige", name: "Beige", hex: "#D4C4A8" },
  { id: "grey", name: "Grey", hex: "#808080" },
  { id: "charcoal", name: "Charcoal", hex: "#36454F" },
  { id: "black", name: "Black", hex: "#1a1a1a" },
  { id: "navy", name: "Navy", hex: "#1B2951" },
  { id: "emerald", name: "Emerald", hex: "#2E5D4B" },
]

const detailOptions = [
  { id: "buttons", name: "Buttons" },
  { id: "diamond-tufting", name: "Diamond Tufting" },
  { id: "channel-lines", name: "Channel Lines" },
  { id: "plain-finish", name: "Plain Finish" },
  { id: "side-wings", name: "Side Wings" },
]

const addons = [
  { id: "pedestals", name: "Matching Pedestals", price: 1500 },
  { id: "bench", name: "Matching Bench", price: 2500 },
  { id: "mini-rug", name: "Mini Rug", price: 800 },
]

// Price calculation
function calculatePrice(config: HeadboardConfig): number {
  let basePrice = 3500
  
  // Size multiplier
  const sizeMultipliers: Record<string, number> = {
    single: 1,
    "three-quarter": 1.15,
    double: 1.3,
    queen: 1.45,
    king: 1.7,
  }
  basePrice *= sizeMultipliers[config.size] || 1
  
  // Style additions
  const styleAdditions: Record<string, number> = {
    "plain-modern": 0,
    "button-tufted": 800,
    "vertical-panels": 600,
    "geometric-panels": 700,
    "curved-top": 500,
    "winged-sides": 900,
    "hotel-style": 1200,
  }
  basePrice += styleAdditions[config.style] || 0
  
  // Height additions
  const heightAdditions: Record<string, number> = {
    standard: 0,
    tall: 400,
    "extra-tall": 800,
  }
  basePrice += heightAdditions[config.height] || 0
  
  // Fabric additions
  const fabricAdditions: Record<string, number> = {
    velvet: 500,
    suede: 300,
    linen: 200,
    "leather-look": 800,
  }
  basePrice += fabricAdditions[config.fabric] || 0
  
  // Add-ons
  config.addons.forEach((addon) => {
    const addonItem = addons.find((a) => a.id === addon)
    if (addonItem) basePrice += addonItem.price
  })
  
  return Math.round(basePrice)
}

interface HeadboardConfig {
  size: string
  style: string
  height: string
  fabric: string
  color: string
  details: string[]
  addons: string[]
}

const defaultConfig: HeadboardConfig = {
  size: "queen",
  style: "button-tufted",
  height: "standard",
  fabric: "velvet",
  color: "charcoal",
  details: ["buttons"],
  addons: [],
}

export function HeadboadConfigurator() {
  const [config, setConfig] = useState<HeadboardConfig>(defaultConfig)

  const price = useMemo(() => calculatePrice(config), [config])
  
  const priceRange = useMemo(() => {
    const minPrice = Math.round(price * 0.9)
    const maxPrice = Math.round(price * 1.1)
    return { min: minPrice, max: maxPrice }
  }, [price])

  const updateConfig = (key: keyof HeadboardConfig, value: string | string[]) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }

  const toggleDetail = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      details: prev.details.includes(id)
        ? prev.details.filter((d) => d !== id)
        : [...prev.details, id],
    }))
  }

  const toggleAddon = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      addons: prev.addons.includes(id)
        ? prev.addons.filter((a) => a !== id)
        : [...prev.addons, id],
    }))
  }

  const resetConfig = () => setConfig(defaultConfig)

  const generateSummary = () => {
    const size = bedSizes.find((s) => s.id === config.size)
    const style = headboardStyles.find((s) => s.id === config.style)
    const height = heights.find((h) => h.id === config.height)
    const fabric = fabricTypes.find((f) => f.id === config.fabric)
    const color = colors.find((c) => c.id === config.color)
    const selectedDetails = detailOptions.filter((d) => config.details.includes(d.id))
    const selectedAddons = addons.filter((a) => config.addons.includes(a.id))

    return `
*CUSTOM HEADBOARD DESIGN*

Bed Size: ${size?.name} (${size?.dimensions})
Style: ${style?.name}
Height: ${height?.name} (${height?.cm}cm)
Fabric: ${fabric?.name}
Color: ${color?.name}
Details: ${selectedDetails.map((d) => d.name).join(", ") || "None"}
Add-ons: ${selectedAddons.map((a) => a.name).join(", ") || "None"}

Estimated Price Range: R${priceRange.min.toLocaleString()} - R${priceRange.max.toLocaleString()}

I'd like to get a quote for this custom headboard design. Thank you!
    `.trim()
  }

  const whatsappLink = generateWhatsAppLink(generateSummary())

  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Preview Panel */}
      <div className="order-1 lg:order-2">
        <div className="sticky top-24">
          <HeadboardPreview config={config} />
          
          {/* Price Summary */}
          <div className="mt-6 p-6 bg-card rounded-xl border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-muted-foreground">Estimated Price Range</span>
              <Button variant="ghost" size="sm" onClick={resetConfig}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>
            <div className="text-3xl font-serif font-bold text-foreground mb-6">
              R{priceRange.min.toLocaleString()} - R{priceRange.max.toLocaleString()}
            </div>
            
            <div className="space-y-3">
              <Button asChild className="w-full bg-gold hover:bg-gold-dark text-charcoal font-semibold" size="lg">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Send Design to WhatsApp
                </a>
              </Button>
              <Button variant="outline" className="w-full" size="lg">
                <Download className="mr-2 h-5 w-5" />
                Save Design Summary
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Configuration Panel */}
      <div className="order-2 lg:order-1 space-y-8">
        {/* Bed Size */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Bed Size</Label>
          <RadioGroup
            value={config.size}
            onValueChange={(v) => updateConfig("size", v)}
            className="grid grid-cols-2 sm:grid-cols-3 gap-3"
          >
            {bedSizes.map((size) => (
              <div key={size.id}>
                <RadioGroupItem value={size.id} id={`size-${size.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`size-${size.id}`}
                  className="flex flex-col items-center justify-center p-4 border-2 border-border rounded-xl cursor-pointer hover:border-gold/50 peer-data-[state=checked]:border-gold peer-data-[state=checked]:bg-gold/10 transition-all"
                >
                  <span className="font-semibold">{size.name}</span>
                  <span className="text-xs text-muted-foreground">{size.dimensions}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Headboard Style */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Headboard Style</Label>
          <RadioGroup
            value={config.style}
            onValueChange={(v) => updateConfig("style", v)}
            className="grid grid-cols-2 gap-3"
          >
            {headboardStyles.map((style) => (
              <div key={style.id}>
                <RadioGroupItem value={style.id} id={`style-${style.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`style-${style.id}`}
                  className="flex items-center justify-center p-4 border-2 border-border rounded-xl cursor-pointer hover:border-gold/50 peer-data-[state=checked]:border-gold peer-data-[state=checked]:bg-gold/10 transition-all text-center"
                >
                  {style.name}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Height */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Height</Label>
          <RadioGroup
            value={config.height}
            onValueChange={(v) => updateConfig("height", v)}
            className="grid grid-cols-3 gap-3"
          >
            {heights.map((height) => (
              <div key={height.id}>
                <RadioGroupItem value={height.id} id={`height-${height.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`height-${height.id}`}
                  className="flex flex-col items-center justify-center p-4 border-2 border-border rounded-xl cursor-pointer hover:border-gold/50 peer-data-[state=checked]:border-gold peer-data-[state=checked]:bg-gold/10 transition-all"
                >
                  <span className="font-semibold">{height.name}</span>
                  <span className="text-xs text-muted-foreground">{height.cm}cm</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Fabric Type */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Fabric Type</Label>
          <RadioGroup
            value={config.fabric}
            onValueChange={(v) => updateConfig("fabric", v)}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {fabricTypes.map((fabric) => (
              <div key={fabric.id}>
                <RadioGroupItem value={fabric.id} id={`fabric-${fabric.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`fabric-${fabric.id}`}
                  className="flex items-center justify-center p-4 border-2 border-border rounded-xl cursor-pointer hover:border-gold/50 peer-data-[state=checked]:border-gold peer-data-[state=checked]:bg-gold/10 transition-all"
                >
                  {fabric.name}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Color */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Color</Label>
          <RadioGroup
            value={config.color}
            onValueChange={(v) => updateConfig("color", v)}
            className="flex flex-wrap gap-3"
          >
            {colors.map((color) => (
              <div key={color.id}>
                <RadioGroupItem value={color.id} id={`color-${color.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`color-${color.id}`}
                  className="flex flex-col items-center gap-2 cursor-pointer group"
                >
                  <div 
                    className="w-12 h-12 rounded-full border-4 border-transparent peer-data-[state=checked]:border-gold transition-all shadow-md"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                    {color.name}
                  </span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Details */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Details / Add-ons</Label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {detailOptions.map((detail) => (
              <div
                key={detail.id}
                className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  config.details.includes(detail.id)
                    ? "border-gold bg-gold/10"
                    : "border-border hover:border-gold/50"
                }`}
                onClick={() => toggleDetail(detail.id)}
              >
                <Checkbox
                  id={`detail-${detail.id}`}
                  checked={config.details.includes(detail.id)}
                  onCheckedChange={() => toggleDetail(detail.id)}
                />
                <Label htmlFor={`detail-${detail.id}`} className="cursor-pointer">
                  {detail.name}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Matching Add-ons */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Matching Items</Label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {addons.map((addon) => (
              <div
                key={addon.id}
                className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  config.addons.includes(addon.id)
                    ? "border-gold bg-gold/10"
                    : "border-border hover:border-gold/50"
                }`}
                onClick={() => toggleAddon(addon.id)}
              >
                <Checkbox
                  id={`addon-${addon.id}`}
                  checked={config.addons.includes(addon.id)}
                  onCheckedChange={() => toggleAddon(addon.id)}
                />
                <div className="flex-1">
                  <Label htmlFor={`addon-${addon.id}`} className="cursor-pointer block">
                    {addon.name}
                  </Label>
                  <span className="text-xs text-gold">+R{addon.price.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
