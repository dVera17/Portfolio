"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Palette, Rocket, Users } from "lucide-react"

export function About() {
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

  const highlights = [
    {
      icon: Code,
      title: "Desarrollo Técnico",
      description: "Diseño y desarrollo de APIs y servicios preparados para producción, con foco en seguridad y escalabilidad.",
    },
    {
      icon: Palette,
      title: "Diseño UX/UI",
      description: "Interfaces y flujos de pago claros y eficientes, orientados a reducir fricción y aumentar finalizaciones.",
    },
    {
      icon: Rocket,
      title: "Integraciones & Sistemas",
      description: "Integración confiable de pasarelas, APMs y servicios externos; manejo de webhooks y entornos sandbox.",
    },
    {
      icon: Users,
      title: "Colaboración",
      description: "Trabajo efectivo en equipos multidisciplinarios.",
    },
  ]

  return (
    <section id="sobre-mi" ref={sectionRef} className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-geist text-primary mb-6">Sobre Mí</h2>
            <div className="space-y-6 text-lg text-muted-foreground font-manrope leading-relaxed">
              <p>
                Soy desarrollador Fullstack con más de 2 años de experiencia construyendo productos digitales de alto impacto. Diseño y desarrollo soluciones end to end: desde APIs seguras y escalables hasta interfaces limpias y eficientes que facilitan la finalización del pago y mejoran la experiencia del usuario.
              </p>
              <p>
                He participado en proyectos en producción, incluyendo integraciones de SINPE Móvil y checkouts personalizados, APIs de facturación, documentación multilenguaje y aplicaciones fullstack para clientes.
              </p>
              <p>
                He liderado reuniones técnicas y me comunico en inglés a nivel profesional, lo que me permite colaborar con equipos internacionales. Me adapto con rapidez a nuevas tecnologías y entrego soluciones enfocadas en resultados.
                Abierto a proyectos en distintos sectores que requieran soluciones técnicas robustas y centradas en el usuario.
              </p>
            </div>
          </div>

          {/* Highlights Grid */}
          <div
            className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="grid grid-cols-2 gap-6">
              {highlights.map((highlight, index) => (
                <Card
                  key={highlight.title}
                  className={`group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 animate-fade-in-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      <div className="p-3 rounded-full bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                        <highlight.icon className="h-6 w-6" />
                      </div>
                    </div>
                    <h3 className="font-semibold font-geist text-foreground mb-2">{highlight.title}</h3>
                    <p className="text-sm text-muted-foreground font-manrope">{highlight.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
