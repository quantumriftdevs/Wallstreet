"use client"

import { Award, TrendingUp, Users } from "lucide-react"

export function AuthoritySection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-card/30 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,oklch(0.78_0.12_85_/_0.08),transparent_50%)]" />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="p-8 md:p-12 rounded-3xl glass border border-secondary/20">
          {/* Icon badges */}
          <div className="flex justify-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
              <Award className="w-6 h-6 text-secondary" />
            </div>
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-secondary" />
            </div>
          </div>

          {/* Section header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">Built by a Creator</h2>
            <p className="text-xl text-secondary font-medium">Who's Done It</p>
          </div>

          {/* Body text */}
          <div className="text-center max-w-2xl mx-auto space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I've monetized multiple TikTok accounts through CRP.
              <span className="text-foreground"> Some I scaled. Some I sold. Some still pay monthly.</span>
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              This community is how I organize the system, the updates, and the opportunities —
              <span className="text-foreground"> so others can do the same without wasting time.</span>
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-border/50">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">10+</div>
              <div className="text-sm text-muted-foreground">Accounts Monetized</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-secondary">$50k+</div>
              <div className="text-sm text-muted-foreground">Total Earnings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary">2+ yrs</div>
              <div className="text-sm text-muted-foreground">Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
