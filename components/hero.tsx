"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const headerOffset = 70 // Offset para compensar el header fijo
      const elementPosition = element.offsetTop
      const offsetPosition = elementPosition - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
    setIsMobileMenuOpen(false)
  }

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 sm:pt-20 px-4"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Partículas grandes */}
        <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-accent/30 rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-primary/20 rounded-full animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/3 w-1.5 h-1.5 bg-accent/40 rounded-full animate-float-slow"></div>
        <div className="absolute top-2/3 right-1/3 w-2.5 h-2.5 bg-primary/25 rounded-full animate-float"></div>
        <div className="absolute top-3/4 left-1/5 w-2 h-2 bg-accent/35 rounded-full animate-float-delayed"></div>
        <div className="absolute top-1/5 right-1/6 w-1.5 h-1.5 bg-primary/30 rounded-full animate-float-slow"></div>
        <div className="absolute top-4/5 right-1/5 w-3 h-3 bg-accent/25 rounded-full animate-float"></div>
        <div className="absolute top-1/6 left-2/5 w-2 h-2 bg-primary/35 rounded-full animate-float-delayed"></div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-transparent to-accent"></div>
        <div className="absolute top-1/4 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-primary rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-accent rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 w-full">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="mb-6 sm:mb-8 animate-fade-in-up">
            <div className="relative inline-block">
              <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 mx-auto rounded-full overflow-hidden border-3 border-accent/30 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
                <img src="/photo.jpeg" alt="Tu foto de perfil" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-green-500 rounded-full border-2 sm:border-3 border-background animate-pulse shadow-lg"></div>
            </div>
          </div>

          {/* Greeting */}
          <div className="mb-4 sm:mb-6">
            <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-accent/10 text-accent rounded-full text-xs sm:text-sm font-medium font-manrope animate-fade-in-up hover:bg-accent/20 transition-colors duration-300">
              👋 ¡Hola! Soy
            </span>
          </div>

          {/* Name */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-geist text-primary mb-3 sm:mb-4 md:mb-6 animate-fade-in-up animate-delay-200 leading-tight">
            Santiago Vera
          </h1>

          {/* Title */}
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold text-foreground mb-4 sm:mb-6 md:mb-8 animate-fade-in-up animate-delay-300 leading-tight">
            Desarrollador <span className="text-accent">Full Stack</span>
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-12 leading-relaxed font-manrope animate-fade-in-up animate-delay-400 px-2">
            Creo experiencias digitales excepcionales combinando diseño innovador con código limpio y eficiente.
            Especializado en Node.js, React y tecnologías modernas.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-16 sm:mb-20 md:mb-24 animate-fade-in-up animate-delay-500 px-2">
            <Button
              size="lg"
              className="text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 font-medium font-manrope group hover:shadow-lg transition-all duration-300 relative z-20 w-full sm:w-auto"
              onClick={() => scrollToSection("proyectos")}
            >
              Ver Proyectos
              <ArrowDown className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-y-1 transition-transform" />
            </Button>
            {/* <Button
              variant="outline"
              size="lg"
              className="text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 font-medium font-manrope bg-transparent hover:bg-accent/5 hover:shadow-lg transition-all duration-300 relative z-20 w-full sm:w-auto"
            >
              Descargar CV
            </Button> */}
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-3 sm:space-x-4 md:space-x-6 animate-fade-in-up animate-delay-600 mb-6 sm:mb-8 relative z-10">
            <a
              href="https://github.com/dVera17"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card hover:bg-accent/10 text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110 hover:shadow-lg"
            >
              <Github className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="sr-only">GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/daniel-santiago-vera/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card hover:bg-accent/10 text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110 hover:shadow-lg"
            >
              <Linkedin className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a
              href="mailto:dsvera174@gmail.com"
              className="p-3 rounded-full bg-card hover:bg-accent/10 text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110 hover:shadow-lg"
            >
              <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="sr-only">Email</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-5 w-5 sm:h-6 sm:w-6 text-muted-foreground" />
      </div> */}
    </section>
  )
}
