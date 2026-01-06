"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState } from "react"

interface HeaderProps {
  scrollY: number
}

export function Header({ scrollY }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isScrolled = scrollY > 50

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg" : "bg-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-automotive-red rounded-lg flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="white"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
                />
              </svg>
            </div>
            <span className="text-2xl font-bold text-automotive-red">
              Elite<span className={cn("text-foreground", isScrolled ? "" : "text-white")}>Motors</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#home"
              className={cn(
                "font-medium transition-colors hover:text-automotive-red",
                isScrolled ? "text-foreground" : "text-white",
              )}
            >
              Home
            </a>
            <a
              href="#features"
              className={cn(
                "font-medium transition-colors hover:text-automotive-red",
                isScrolled ? "text-foreground" : "text-white",
              )}
            >
              Features
            </a>
            <a
              href="#about"
              className={cn(
                "font-medium transition-colors hover:text-automotive-red",
                isScrolled ? "text-foreground" : "text-white",
              )}
            >
              About
            </a>
            <a
              href="#contact"
              className={cn(
                "font-medium transition-colors hover:text-automotive-red",
                isScrolled ? "text-foreground" : "text-white",
              )}
            >
              Contact
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              className={cn("font-medium", isScrolled ? "" : "text-white hover:text-white hover:bg-white/20")}
            >
              Sign In
            </Button>
            <Button className="bg-automotive-red hover:bg-automotive-red/90 text-white font-semibold">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
            {mobileMenuOpen ? (
              <X className={cn("w-6 h-6", isScrolled ? "text-foreground" : "text-white")} />
            ) : (
              <Menu className={cn("w-6 h-6", isScrolled ? "text-foreground" : "text-white")} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="flex flex-col gap-4 p-6">
            <a href="#home" className="font-medium hover:text-automotive-red transition-colors">
              Home
            </a>
            <a href="#features" className="font-medium hover:text-automotive-red transition-colors">
              Features
            </a>
            <a href="#about" className="font-medium hover:text-automotive-red transition-colors">
              About
            </a>
            <a href="#contact" className="font-medium hover:text-automotive-red transition-colors">
              Contact
            </a>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Button variant="outline" className="w-full bg-transparent">
                Sign In
              </Button>
              <Button className="w-full bg-automotive-red hover:bg-automotive-red/90 text-white">Get Started</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
