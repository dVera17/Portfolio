"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"

export function Experience() {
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

  const experiences = [
    {
      title: "Líder de Integraciones",
      company: "88Pay",
      location: "Remoto",
      period: "2024 - Presente",
      description:
        "Diseño, desarrollo y optimización de sistemas de integración de pagos para diversos métodos: tarjetas en línea, pagos en efectivo, transferencias bancarias y billeteras digitales en LATAM. Implemento integraciones seguras y de alto rendimiento, asegurando escalabilidad y confiabilidad en las transacciones.",
      technologies: ["React", "Next.js", "Node.js", "Express", "AWS", "MySQL", "MongoDB"],
      current: true,
    },
    {
      title: "Full Stack Developer",
      company: "Campuslands",
      location: "Santander, Colombia",
      period: "2023 - 2024",
      description:
        "Participé en un programa intensivo de desarrollo de software enfocado en tecnologías Full Stack. Desarrollé aplicaciones web escalables aplicando metodologías ágiles y buenas prácticas de la industria. Apliqué técnicas de modelado de bases de datos y versionamiento de APIs para entregas más eficientes.",
      technologies: ["React", "Node.js", "Express", "MySQL", "MongoDB", "Git"],
      current: false,
    },
  ]

  return (
    <section id="experiencia" ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating circles */}
        <div className="absolute top-1/4 left-1/6 w-20 h-20 border-2 border-accent/35 rounded-full animate-float"></div>
        <div className="absolute top-3/4 right-1/5 w-16 h-16 border-2 border-primary/30 rounded-full animate-float-slow"></div>
        <div className="absolute top-1/2 left-3/4 w-12 h-12 border-2 border-accent/40 rounded-full animate-float-delayed"></div>

        {/* Floating triangles */}
        <div className="absolute top-1/6 right-1/3 w-14 h-14 border-2 border-primary/35 rotate-45 animate-float"></div>
        <div className="absolute top-5/6 left-1/4 w-10 h-10 border-2 border-accent/45 rotate-12 animate-float-delayed"></div>

        {/* Floating squares */}
        <div className="absolute top-2/3 right-1/6 w-12 h-12 border-2 border-primary/25 rotate-45 animate-float-slow"></div>
        <div className="absolute top-1/3 left-1/8 w-16 h-16 border-2 border-accent/20 rotate-12 animate-float"></div>

        {/* Gradient lines */}
        <div className="absolute top-1/5 left-1/2 w-28 h-1 bg-gradient-to-r from-transparent via-primary/35 to-transparent rotate-45 animate-float"></div>
        <div className="absolute top-4/5 right-1/4 w-20 h-1 bg-gradient-to-r from-transparent via-accent/40 to-transparent -rotate-45 animate-float-delayed"></div>

        {/* Small particles */}
        <div className="absolute top-1/8 right-1/8 w-2 h-2 bg-accent/45 rounded-full animate-float-delayed"></div>
        <div className="absolute top-7/8 left-1/3 w-1.5 h-1.5 bg-primary/40 rounded-full animate-float"></div>
        <div className="absolute top-1/2 right-1/2 w-2.5 h-2.5 bg-accent/35 rounded-full animate-float-slow"></div>

        {/* Additional background elements */}
        <div className="absolute top-1/3 right-1/8 w-6 h-6 bg-primary/15 rotate-45 animate-float"></div>
        <div className="absolute bottom-1/4 left-1/6 w-8 h-8 bg-accent/10 rounded-full animate-float-delayed"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-geist text-primary mb-6">Experiencia</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-manrope">
            Mi trayectoria profesional construyendo soluciones innovadoras
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>

          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <div
                key={experience.title}
                className={`relative transition-all duration-1000 animate-fade-in-up`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-6 w-4 h-4 rounded-full border-4 border-background ${experience.current ? "bg-accent" : "bg-muted-foreground"
                    }`}
                ></div>

                {/* Content */}
                <div className="ml-20">
                  <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                          <CardTitle className="text-xl font-geist text-foreground group-hover:text-accent transition-colors">
                            {experience.title}
                          </CardTitle>
                          <CardDescription className="text-lg font-semibold text-primary font-manrope">
                            {experience.company}
                          </CardDescription>
                        </div>
                        {experience.current && <Badge className="bg-accent/10 text-accent w-fit">Actual</Badge>}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground font-manrope">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {experience.period}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {experience.location}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4 font-manrope leading-relaxed">
                        {experience.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="font-manrope">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
