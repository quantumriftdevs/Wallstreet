"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Shield, MessageCircle } from "lucide-react"

export function FinalCtaSection() {
  return (
    <section className="py-16 md:py-24 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.75_0.18_145_/_0.1),transparent_60%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">
          Ready to{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Start?</span>
        </h2>

        {/* Subtext */}
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto text-pretty leading-relaxed">
          Whether your goal is $100/month or a full income stream — this is where it starts.
        </p>

        {/* CTA Button */}
        <a href="https://chat.whatsapp.com/InZpfYZMTcP1AJe4Vf1N0i" target="_blank" rel="noopener noreferrer">
          <Button
            size="lg"
            className="h-16 px-10 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full glow-green transition-all duration-300 hover:scale-105 active:scale-95 min-w-[320px]"
          >
            <span>Join Wall Street Now</span>
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </a>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>Free to join</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-secondary" />
            <span>Limited access</span>
          </div>
          <div className="flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-primary" />
            <span>No spam</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-border/30">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Wall Street 🔥💸💸 • All rights reserved
          </p>
        </div>
      </div>
    </section>
  )
}
