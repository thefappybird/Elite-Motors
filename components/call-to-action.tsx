"use client";

import { useInView } from "@/hooks/use-in-view";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin } from "lucide-react";

export function CallToAction() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section
      id="contact"
      className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
      ref={ref}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      {/* Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-automotive-red/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-automotive-accent/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "text-center mb-16 transition-all duration-1000 transform",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
            Contact Us Today
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 text-pretty leading-relaxed">
            Please be advised that Elite motors is a frontend only landing page
            created to showcase my React and Next.js skills and is in no way a
            real car dealership.
          </p>
          <Button
            size="lg"
            className="bg-automotive-red hover:bg-automotive-red/90 text-white font-semibold text-lg px-10 py-6"
          >
            Schedule Your Visit
          </Button>
        </div>

        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-1000 delay-200 transform",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}
        >
          {[
            {
              icon: Phone,
              title: "Call Us",
              content: "+971 52 596 5823",
              subtext: "Mon-Sat, 9AM-7PM",
            },
            {
              icon: Mail,
              title: "Email Us",
              content: "alex.banaag1@gmail.com",
              subtext: "24/7 Response Time",
            },
            {
              icon: MapPin,
              title: "Visit Us",
              content: "Al Qusais, Dubai",
              subtext: "UAE",
            },
          ].map((contact, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 text-center hover:border-automotive-red transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded-full bg-automotive-red/10 flex items-center justify-center mx-auto mb-4">
                <contact.icon className="w-7 h-7 text-automotive-red" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {contact.title}
              </h3>
              <p className="text-automotive-accent font-semibold mb-1">
                {contact.content}
              </p>
              <p className="text-slate-400 text-sm">{contact.subtext}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
