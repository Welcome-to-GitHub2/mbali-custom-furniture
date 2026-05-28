"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { MessageCircle, Download, RotateCcw } from "lucide-react"
import { CouchPreview } from "./couch-preview"
import { generateWhatsAppLink } from "@/components/whatsapp-button"

// Configuration options
const couchTypes = [
  { id: "2-seater", name: "2-Seater", seats: 2 },
  { id: "3-seater", name: "3-Seater", seats: 3 },
  { id: "l-shape", name: "L-Shape", seats: 5 },
  { id: "corner", name: "Corner Couch", seats: 5 },
  { id: "u-shape", name: "U-Shape", seats: 7 },
  { id: "occasional", name: "Occasional Chair", seats: 1 },
]

const armStyles = [
  { id: "square", name: "Square" },
  { id: "rounded", name: "Rounded" },
  { id: "slim-modern", name: "Slim Modern" },
  { id: "no-arms", name: "No Arms" },
]

const backrestStyles = [
  { id: "standard", name: "Standard" },
  { id: "tufted", name: "Tufted" },
  { id: "cushion-back", name: "Cushion-Back" },
  { id: "high-back", name: "High-Back Luxury" },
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
  { id: "brown", name: "Brown", hex: "#5D4037" },
  { id: "navy", name: "Navy", hex: "#1B2951" },
  { id: "olive", name: "Olive", hex: "#556B2F" },
]

const legStyles = [
  { id: "wood", name: "Wood" },
  { id: "metal", name: "Metal" },
  { id: "hidden", name: "Hidden Base" },
  { id: "block", name: "Short Block Legs" },
]

const extras = [
  { id: "scatter-cushions", name: "Scatter Cushions", price: 600 },
  { id: "ottoman", name: "Ottoman", price: 2500 },
  { id: "extra-length", name: "Extra Length (+30cm)", price: 1500 },
  { id: "storage", name: "Storage Compartment", price: 1800 },
]

// Price calculation
function calculatePrice(config: CouchConfig): number {
  let basePrice = 8500
  
  // Type multiplier
  const typeMultipliers: Record<string, number> = {
    "2-seater": 1,
    "3-seater": 1.35,
    "l-shape": 2.2,
    corner: 2.4,
    "u-shape": 3,
    occasional: 0.6,
  }
  basePrice *= typeMultipliers[config.type] || 1
  
  // Arm style additions
  const armAdditions: Record<string, number> = {
    square: 0,
    rounded: 200,
    "slim-modern": 100,
    "no-arms": -300,
  }
  basePrice += armAdditions[config.armStyle] || 0
  
  // Backrest additions
  const backrestAdditions: Record<string, number> = {
    standard: 0,
    tufted: 1200,
    "cushion-back": 800,
    "high-back": 1500,
  }
  basePrice += backrestAdditions[config.backrestStyle] || 0
  
  // Fabric additions
  const fabricAdditions: Record<string, number> = {
    velvet: 1200,
    suede: 800,
    linen: 500,
    "leather-look": 2000,
  }
  basePrice += fabricAdditions[config.fabric] || 0
  
  // Leg style additions
  const legAdditions: Record<string, number> = {
    wood: 0,
    metal: 400,
    hidden: 200,
    block: 100,
  }
  basePrice += legAdditions[config.legStyle] || 0
  
  // Extras
  config.extras.forEach((extra) => {
    const extraItem = extras.find((e) => e.id === extra)
    if (extraItem) basePrice += extraItem.price
  })
  
  return Math.round(basePrice)
}

interface CouchConfig {
  type: string
  armStyle: string
  backrestStyle: string
  fabric: string
  color: string
  legStyle: string
  extras: string[]
}

const defaultConfig: CouchConfig = {
  type: "3-seater",
  armStyle: "square",
  backrestStyle: "standard",
  fabric: "velvet",
  color: "grey",
  legStyle: "wood",
  extras: [],
}

export function CouchConfigurator() {
  const [config, setConfig] = useState<CouchConfig>(defaultConfig)

  const price = useMemo(() => calculatePrice(config), [config])
  
  const priceRange = useMemo(() => {
    const minPrice = Math.round(price * 0.9)
    const maxPrice = Math.round(price * 1.1)
    return { min: minPrice, max: maxPrice }
  }, [price])

  const updateConfig = (key: keyof CouchConfig, value: string | string[]) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }

  const toggleExtra = (id: string) => {
    setConfig((prev) => ({
      ...prev,
      extras: prev.extras.includes(id)
        ? prev.extras.filter((e) => e !== id)
        : [...prev.extras, id],
    }))
  }

  const resetConfig = () => setConfig(defaultConfig)

  const generateSummary = () => {
    const type = couchTypes.find((t) => t.id === config.type)
    const arm = armStyles.find((a) => a.id === config.armStyle)
    const backrest = backrestStyles.find((b) => b.id === config.backrestStyle)
    const fabric = fabricTypes.find((f) => f.id === config.fabric)
    const color = colors.find((c) => c.id === config.color)
    const leg = legStyles.find((l) => l.id === config.legStyle)
    const selectedExtras = extras.filter((e) => config.extras.includes(e.id))

    return `
*CUSTOM COUCH DESIGN*

Couch Type: ${type?.name}
Arm Style: ${arm?.name}
Backrest Style: ${backrest?.name}
Fabric: ${fabric?.name}
Color: ${color?.name}
Leg Style: ${leg?.name}
Extras: ${selectedExtras.map((e) => e.name).join(", ") || "None"}

Estimated Price Range: R${priceRange.min.toLocaleString()} - R${priceRange.max.toLocaleString()}

I'd like to get a quote for this custom couch design. Thank you!
    `.trim()
  }

  const whatsappLink = generateWhatsAppLink(generateSummary())

  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Preview Panel */}
      <div className="order-1 lg:order-2">
        <div className="sticky top-24">
          <CouchPreview config={config} />
          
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
        {/* Couch Type */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Couch Type</Label>
          <RadioGroup
            value={config.type}
            onValueChange={(v) => updateConfig("type", v)}
            className="grid grid-cols-2 sm:grid-cols-3 gap-3"
          >
            {couchTypes.map((type) => (
              <div key={type.id}>
                <RadioGroupItem value={type.id} id={`type-${type.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`type-${type.id}`}
                  className="flex flex-col items-center justify-center p-4 border-2 border-border rounded-xl cursor-pointer hover:border-gold/50 peer-data-[state=checked]:border-gold peer-data-[state=checked]:bg-gold/10 transition-all"
                >
                  <span className="font-semibold">{type.name}</span>
                  <span className="text-xs text-muted-foreground">{type.seats} seats</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Arm Style */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Arm Style</Label>
          <RadioGroup
            value={config.armStyle}
            onValueChange={(v) => updateConfig("armStyle", v)}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {armStyles.map((arm) => (
              <div key={arm.id}>
                <RadioGroupItem value={arm.id} id={`arm-${arm.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`arm-${arm.id}`}
                  className="flex items-center justify-center p-4 border-2 border-border rounded-xl cursor-pointer hover:border-gold/50 peer-data-[state=checked]:border-gold peer-data-[state=checked]:bg-gold/10 transition-all text-center"
                >
                  {arm.name}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Backrest Style */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Backrest Style</Label>
          <RadioGroup
            value={config.backrestStyle}
            onValueChange={(v) => updateConfig("backrestStyle", v)}
            className="grid grid-cols-2 gap-3"
          >
            {backrestStyles.map((backrest) => (
              <div key={backrest.id}>
                <RadioGroupItem value={backrest.id} id={`backrest-${backrest.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`backrest-${backrest.id}`}
                  className="flex items-center justify-center p-4 border-2 border-border rounded-xl cursor-pointer hover:border-gold/50 peer-data-[state=checked]:border-gold peer-data-[state=checked]:bg-gold/10 transition-all text-center"
                >
                  {backrest.name}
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
                <RadioGroupItem value={color.id} id={`couch-color-${color.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`couch-color-${color.id}`}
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

        {/* Leg Style */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Leg Style</Label>
          <RadioGroup
            value={config.legStyle}
            onValueChange={(v) => updateConfig("legStyle", v)}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3"
          >
            {legStyles.map((leg) => (
              <div key={leg.id}>
                <RadioGroupItem value={leg.id} id={`leg-${leg.id}`} className="peer sr-only" />
                <Label
                  htmlFor={`leg-${leg.id}`}
                  className="flex items-center justify-center p-4 border-2 border-border rounded-xl cursor-pointer hover:border-gold/50 peer-data-[state=checked]:border-gold peer-data-[state=checked]:bg-gold/10 transition-all"
                >
                  {leg.name}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Extras */}
        <div className="space-y-4">
          <Label className="text-lg font-semibold">Extras</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {extras.map((extra) => (
              <div
                key={extra.id}
                className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  config.extras.includes(extra.id)
                    ? "border-gold bg-gold/10"
                    : "border-border hover:border-gold/50"
                }`}
                onClick={() => toggleExtra(extra.id)}
              >
                <Checkbox
                  id={`extra-${extra.id}`}
                  checked={config.extras.includes(extra.id)}
                  onCheckedChange={() => toggleExtra(extra.id)}
                />
                <div className="flex-1">
                  <Label htmlFor={`extra-${extra.id}`} className="cursor-pointer block">
                    {extra.name}
                  </Label>
                  <span className="text-xs text-gold">+R{extra.price.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
