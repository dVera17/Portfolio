"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MapPin, MessageCircle, Clock, Linkedin } from "lucide-react"

export function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "WhatsApp",
      description: "Para conversaciones rápidas y directas",
      value: "+57 (323) 234-8041",
      href: "https://wa.me/573232348041",
      color: "bg-green-500/10 text-green-600 hover:bg-green-500/20",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      description: "Conectemos profesionalmente",
      value: "linkedin.com/in/daniel-santiago-vera",
      href: "https://www.linkedin.com/in/daniel-santiago-vera/",
      color: "bg-blue-500/10 text-blue-600 hover:bg-blue-500/20",
    },
    {
      icon: Mail,
      title: "Email",
      description: "Para oportunidades laborales y colaboraciones",
      value: "dsvera174@gmail.com",
      href: "mailto:dsvera174@gmail.com",
      color: "bg-purple-500/10 text-purple-600 hover:bg-purple-500/20",
    },
  ]

  const quickInfo = [
    {
      icon: MapPin,
      title: "Ubicación",
      value: "Colombia",
    },
    {
      icon: Clock,
      title: "Disponibilidad",
      value: "Lunes - Viernes, 9AM - 6PM",
    },
  ]

  return (
    <section id="contacto" ref={sectionRef} className="py-16 sm:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-geist text-primary mb-4 sm:mb-6">Contacto</h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto font-manrope px-4">
            ¿Tienes un proyecto en mente? Elige la forma que prefieras para conectar conmigo
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <Card
              key={method.title}
              className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer animate-fade-in-up border-0 bg-card/50 backdrop-blur-sm`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <a href={method.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                <CardHeader className="text-center pb-3">
                  <div
                    className={`w-16 h-16 mx-auto rounded-full ${method.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    <method.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-lg font-geist text-foreground group-hover:text-accent transition-colors">
                    {method.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground mb-2 font-manrope">{method.description}</p>
                  <p className="font-medium text-accent font-manrope text-sm">{method.value}</p>
                </CardContent>
              </a>
            </Card>
          ))}
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {quickInfo.map((info, index) => (
            <Card
              key={info.title}
              className={`text-center animate-fade-in-up bg-card/30 backdrop-blur-sm border-0`}
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-center space-x-3">
                  <div className="p-2 rounded-full bg-accent/10 text-accent">
                    <info.icon className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <p className="font-medium font-geist text-foreground">{info.title}</p>
                    <p className="text-muted-foreground font-manrope">{info.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
