"use client"

import { useState, useEffect } from "react"
import { ArrowUp, Heart, Code2 } from "lucide-react"

export function Footer() {
  const [isVisible, setIsVisible] = useState(false)
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )

    const footerElement = document.getElementById("footer")
    if (footerElement) {
      observer.observe(footerElement)
    }

    return () => observer.disconnect()
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer
      id="footer"
      className="relative bg-gradient-to-t from-muted/20 to-background border-t border-border/30 overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent/40 rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-primary/30 rounded-full animate-float-delayed"></div>
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-accent/30 rounded-full animate-float-slow"></div>
        <div className="absolute top-2/3 right-1/4 w-1 h-1 bg-primary/40 rounded-full animate-float"></div>
        <div className="absolute bottom-1/4 right-2/3 w-2 h-2 bg-accent/20 rounded-full animate-float-delayed"></div>

        {/* Subtle background glow */}
        <div
          className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-32 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-full blur-3xl transition-opacity duration-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
        ></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div
          className={`text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="inline-flex items-center space-x-2 mb-6 group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
              <Code2 className="h-4 w-4 text-white" />
            </div>
            <h3 className="text-xl font-bold font-geist text-primary group-hover:text-accent transition-colors duration-300">
              Daniel Vera | Full Stack Developer
            </h3>
          </div>

          <p className="text-base text-muted-foreground font-manrope mb-6 max-w-xl mx-auto">
            Transformando ideas en experiencias digitales excepcionales y de alto impacto
          </p>

          <div className="w-16 h-px bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-6"></div>

          <div className="space-y-3">
            <div className="flex items-center justify-center space-x-2 text-muted-foreground font-manrope text-sm">
              <span>© {currentYear} Santiago Vera</span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                Portafolio personal
              </span>
            </div>

            <button
              onClick={scrollToTop}
              className="group inline-flex items-center space-x-1 text-xs text-muted-foreground/70 hover:text-accent transition-all duration-300 hover:-translate-y-0.5"
            >
              <ArrowUp className="h-3 w-3 group-hover:animate-bounce" />
              <span className="font-manrope">Volver al inicio</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"></div>
    </footer>
  )
}
