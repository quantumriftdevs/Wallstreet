"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Flame } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center px-4 py-16 md:py-24 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.75_0.18_145_/_0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,oklch(0.78_0.12_85_/_0.06),transparent_50%)]" />

      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 md:w-72 md:h-72 bg-secondary/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Flame className="w-4 h-4 text-secondary" />
          <span className="text-sm font-medium text-foreground/80">Private Creator Community</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150 text-balance">
          Turn TikTok Views Into{" "}
          <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient">
            Monthly Income
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300 text-pretty leading-relaxed">
          Learn how creators are earning $100–$1,000+ every month from short videos — even if they live outside eligible
          countries.
        </p>

        {/* CTA Button */}
        <div className="animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500">
          <a href="https://chat.whatsapp.com/InZpfYZMTcP1AJe4Vf1N0i" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full glow-green transition-all duration-300 hover:scale-105 active:scale-95 min-w-[280px]"
            >
              <span>Join Wall Street</span>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </a>

          {/* Trust line */}
          <p className="mt-4 text-sm text-muted-foreground">Private creator community • Real systems • No noise</p>
        </div>
      </div>
    </section>
  )
}
