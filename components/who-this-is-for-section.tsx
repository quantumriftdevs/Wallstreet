"use client"

import { Check, X } from "lucide-react"

const forYou = [
  "You want predictable online income",
  "You're tired of posting with no results",
  "You're ready to follow a proven system",
  "You want access to real monetized creators",
]

const notForYou = ['You\'re looking for "overnight riches"', "You don't want to learn or test", "You hate consistency"]

export function WhoThisIsForSection() {
  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            This Is For <span className="text-primary">You</span> If…
          </h2>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* For you */}
          <div className="p-6 md:p-8 rounded-2xl glass border border-primary/20 hover:border-primary/40 transition-colors">
            <h3 className="text-xl font-semibold mb-6 text-primary">Perfect fit ✓</h3>
            <ul className="space-y-4">
              {forYou.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not for you */}
          <div className="p-6 md:p-8 rounded-2xl glass border border-destructive/20 hover:border-destructive/40 transition-colors">
            <h3 className="text-xl font-semibold mb-6 text-destructive">Not for you if ✗</h3>
            <ul className="space-y-4">
              {notForYou.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-destructive/20 flex items-center justify-center mt-0.5">
                    <X className="w-4 h-4 text-destructive" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
