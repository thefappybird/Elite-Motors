"use client"

import { useInView } from "@/hooks/use-in-view"
import { Button } from "@/components/ui/button"
import { CheckCircle2, ArrowRight } from "lucide-react"

export function About() {
  const [ref, isInView] = useInView({ threshold: 0.2 })

  const highlights = [
    "Over 500 premium vehicles in stock",
    "Flexible financing options available",
    "Trade-in program with competitive rates",
    "Extended warranty packages included",
  ]

  return (
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div
            className={cn(
              "relative transition-all duration-1000 transform",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
            )}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src="/luxury-car-showroom-interior-with-modern-lighting.jpg" alt="Showroom" className="w-full h-auto object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 -right-6 bg-automotive-red text-white p-6 rounded-xl shadow-xl">
              <div className="text-4xl font-bold">15+</div>
              <div className="text-sm font-medium">Years of Excellence</div>
            </div>
          </div>

          {/* Content Side */}
          <div
            className={cn(
              "transition-all duration-1000 delay-200 transform",
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10",
            )}
          >
            <div className="inline-block px-4 py-2 rounded-full bg-automotive-red/10 text-automotive-red text-sm font-semibold mb-6">
              About Us
            </div>

            <h2 className="text-4xl font-bold text-foreground mb-6 text-balance">
              Your Trusted Partner in Automotive Excellence
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              For over 15 years, Elite Motors has been the premier destination for discerning drivers seeking
              exceptional vehicles and unparalleled service. Our commitment to quality and customer satisfaction sets us
              apart in the automotive industry.
            </p>

            <div className="space-y-4 mb-8">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-automotive-red flex-shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{highlight}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-automotive-red hover:bg-automotive-red/90 text-white font-semibold group">
              Learn More About Us
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
