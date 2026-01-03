"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const screenshots = [
  {
    id: 1,
    label: "Creator Rewards Dashboard",
    amount: "$12.7K",
    image: "/images/c129bbc6-d828-419b-b098.jpeg",
  },
  {
    id: 2,
    label: "Monthly Payout Proof",
    amount: "£945.80",
    image: "/images/dfcdb114-21a9-41e7-94f8.jpeg",
  },
  {
    id: 3,
    label: "TikTok Analytics",
    amount: "2.8K Views",
    image: "/images/05860bd7-d2f1-48d5-95f2.jpeg",
  },
  {
    id: 4,
    label: "Monetization Unlocked",
    amount: "Verified",
    image: "/images/d759f4ba-95a1-40fe-a032.jpeg",
  },
]

export function SocialProofSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screenshots.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const goToPrev = () => setActiveIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length)
  const goToNext = () => setActiveIndex((prev) => (prev + 1) % screenshots.length)

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-balance">
            Real Results. <span className="text-primary">Real Creators.</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto text-pretty">
            Screenshots don't lie. These are real CRP dashboards, payouts, and account sales from creators inside the
            system.
          </p>
        </div>

        {/* Screenshot carousel */}
        <div className="relative">
          {/* Main carousel */}
          <div className="flex items-center justify-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={goToPrev}
              className="hidden md:flex h-12 w-12 rounded-full glass hover:bg-muted/50"
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>

            <div className="relative w-full max-w-xs sm:max-w-sm aspect-[9/16] overflow-hidden rounded-2xl glass">
              {screenshots.map((screenshot, index) => (
                <div
                  key={screenshot.id}
                  className={`absolute inset-0 transition-all duration-500 ${
                    index === activeIndex
                      ? "opacity-100 translate-x-0"
                      : index < activeIndex
                        ? "opacity-0 -translate-x-full"
                        : "opacity-0 translate-x-full"
                  }`}
                >
                  <Image
                    src={screenshot.image || "/placeholder.svg"}
                    alt={screenshot.label}
                    fill
                    className="object-cover object-top rounded-xl"
                    sizes="(max-width: 640px) 100vw, 384px"
                  />
                  {/* Overlay label */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-4">
                    <div className="text-sm text-muted-foreground">{screenshot.label}</div>
                    <div className="text-lg font-bold text-primary">{screenshot.amount}</div>
                  </div>
                </div>
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={goToNext}
              className="hidden md:flex h-12 w-12 rounded-full glass hover:bg-muted/50"
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Mobile navigation */}
          <div className="flex md:hidden justify-center gap-4 mt-4">
            <Button variant="ghost" size="icon" onClick={goToPrev} className="h-12 w-12 rounded-full glass">
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button variant="ghost" size="icon" onClick={goToNext} className="h-12 w-12 rounded-full glass">
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {screenshots.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === activeIndex ? "w-8 bg-primary" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
