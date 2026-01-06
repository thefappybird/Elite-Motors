"use client"

import { Button } from "@/components/ui/button"
import { ChevronRight, Play } from "lucide-react"
import { useEffect, useState } from "react"

export function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      {/* Animated Accent Lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-automotive-red to-transparent animate-slide-right" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-automotive-accent to-transparent animate-slide-left" />

      {/* Car Image with Parallax Effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={cn(
            "transition-all duration-1000 transform",
            mounted ? "opacity-30 scale-100" : "opacity-0 scale-95",
          )}
        >
          <img src="/luxury-sports-car-silhouette-side-view.jpg" alt="Luxury Car" className="w-full max-w-6xl h-auto object-contain" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          className={cn(
            "transition-all duration-1000 delay-200 transform",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-automotive-red/10 border border-automotive-red/20 text-automotive-red text-sm font-medium mb-6 backdrop-blur-sm">
            <span className="w-2 h-2 bg-automotive-red rounded-full animate-pulse" />
            New 2026 Collection Available
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 text-balance leading-tight">
            Drive Your Dreams,
            <br />
            <span className="bg-gradient-to-r from-automotive-red via-automotive-accent to-automotive-red bg-clip-text text-transparent animate-gradient">
              Own Your Destiny
            </span>
          </h1>

          <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto text-pretty leading-relaxed">
            Experience unparalleled luxury and performance with our exclusive collection of premium vehicles. Your
            perfect ride awaits.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-automotive-red hover:bg-automotive-red/90 text-white font-semibold text-lg px-8 py-6 group"
            >
              Explore Inventory
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-slate-900 font-semibold text-lg px-8 py-6 group backdrop-blur-sm bg-transparent"
            >
              <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div
          className={cn(
            "grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 transition-all duration-1000 delay-500 transform",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
          )}
        >
          {[
            { value: "500+", label: "Premium Vehicles" },
            { value: "15+", label: "Years Experience" },
            { value: "10K+", label: "Happy Customers" },
            { value: "98%", label: "Satisfaction Rate" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-slate-400 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
