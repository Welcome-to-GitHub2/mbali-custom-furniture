"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HeadboadConfigurator } from "./headboard-configurator"
import { CouchConfigurator } from "./couch-configurator"
import { Sparkles } from "lucide-react"

export function DesignStudio() {
  const [activeTab, setActiveTab] = useState("headboard")

  return (
    <section className="min-h-screen bg-background">
      {/* Hero Header */}
      <div className="bg-charcoal text-cream py-16 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold/20 rounded-full text-gold text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              Interactive Design Studio
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold mb-6 text-balance">
              Design Your Own Furniture
            </h1>
            <p className="text-lg text-cream/70 leading-relaxed max-w-2xl">
              Create your perfect custom piece with our interactive configurator. Choose every detail — from size and style to fabric and color — and see your design come to life in real-time.
            </p>
          </div>
        </div>
      </div>

      {/* Configurator */}
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8 lg:mb-12">
            <TabsTrigger 
              value="headboard" 
              className="text-base py-3 data-[state=active]:bg-gold data-[state=active]:text-charcoal"
            >
              Design Headboard
            </TabsTrigger>
            <TabsTrigger 
              value="couch"
              className="text-base py-3 data-[state=active]:bg-gold data-[state=active]:text-charcoal"
            >
              Design Couch
            </TabsTrigger>
          </TabsList>

          <TabsContent value="headboard" className="mt-0">
            <HeadboadConfigurator />
          </TabsContent>

          <TabsContent value="couch" className="mt-0">
            <CouchConfigurator />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
