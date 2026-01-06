"use client"

import { useInView } from "@/hooks/use-in-view"
import { Shield, Zap, Award, Headphones } from "lucide-react"

export function Features() {
  const [ref, isInView] = useInView({ threshold: 0.2 })

  const features = [
    {
      icon: Shield,
      title: "Certified Quality",
      description: "Every vehicle undergoes rigorous inspection and certification process",
    },
    {
      icon: Zap,
      title: "Fast Financing",
      description: "Get approved in minutes with our streamlined financing options",
    },
    {
      icon: Award,
      title: "Best Warranties",
      description: "Industry-leading warranty coverage on all premium vehicles",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock customer service for all your automotive needs",
    },
  ]

  return (
    <section id="features" className="py-24 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Why Choose Elite Motors</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            We provide exceptional service and premium vehicles that exceed expectations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={cn(
                "group p-8 rounded-2xl bg-card border border-border hover:border-automotive-red transition-all duration-500 hover:shadow-xl hover:shadow-automotive-red/10 transform hover:-translate-y-2",
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-automotive-red/10 flex items-center justify-center mb-6 group-hover:bg-automotive-red transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-automotive-red group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ")
}
