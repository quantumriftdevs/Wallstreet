"use client"

import { UserPlus, BookOpen, DollarSign } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Join the community",
    description: "Get instant access to Wall Street 🔥💸💸",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Learn the system",
    description: "Master the exact setup, niches, and posting system",
  },
  {
    number: "03",
    icon: DollarSign,
    title: "Start earning",
    description: "Monetize your account — or buy a ready-to-earn one",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-16 md:py-24 px-4 bg-card/30">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            How It <span className="text-primary">Works</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line - desktop only */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-border to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative group">
                {/* Step card */}
                <div className="p-8 rounded-2xl glass text-center hover:bg-card/60 transition-all duration-300 hover:scale-[1.02]">
                  {/* Number badge */}
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/30 mb-6 group-hover:border-primary/60 group-hover:glow-green transition-all duration-300">
                    <span className="text-2xl font-bold text-primary">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 mx-auto rounded-xl bg-muted/50 flex items-center justify-center mb-4">
                    <step.icon className="w-7 h-7 text-secondary" />
                  </div>

                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-4">
                    <div className="w-0.5 h-8 bg-gradient-to-b from-border to-transparent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom text */}
        <div className="text-center mt-12">
          <p className="text-2xl font-semibold text-muted-foreground">That's it.</p>
        </div>
      </div>
    </section>
  )
}
