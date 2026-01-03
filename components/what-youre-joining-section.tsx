"use client"

import { TrendingUp, Target, Lightbulb, ShoppingCart, Users } from "lucide-react"

const features = [
  {
    icon: TrendingUp,
    title: "Monetize TikTok through CRP",
    description: "Learn the Creator Rewards Program inside and out",
  },
  {
    icon: Target,
    title: "Grow niche pages that pay",
    description: "Find profitable niches that actually generate income",
  },
  {
    icon: Lightbulb,
    title: "Post smarter",
    description: "Use proven formats, POVs, and trending strategies",
  },
  {
    icon: ShoppingCart,
    title: "Buy & sell accounts safely",
    description: "Access secure TikTok & YouTube account marketplace",
  },
  {
    icon: Users,
    title: "Connect with real creators",
    description: "Network with creators doing real numbers",
  },
]

export function WhatYoureJoiningSection() {
  return (
    <section className="py-16 md:py-24 px-4 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.75_0.18_145_/_0.05),transparent_70%)]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-balance">
            What You're <span className="text-secondary">Joining</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Wall Street 🔥💸💸 is a private creator community built around one thing:
            <span className="text-foreground font-medium"> turning TikTok into a real income stream.</span>
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl glass hover:bg-card/80 transition-all duration-300 hover:scale-[1.02] hover:glow-green"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="text-center p-6 rounded-2xl glass max-w-2xl mx-auto">
          <p className="text-lg text-muted-foreground">
            <span className="text-foreground font-medium">No guessing. No recycled Twitter advice.</span>
            <br />
            Just what works — updated in real time.
          </p>
        </div>
      </div>
    </section>
  )
}
