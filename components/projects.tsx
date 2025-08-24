"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Zap } from "lucide-react"

export function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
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

  const projects = [
    {
      title: "Integración SINPE Móvil",
      description:
        "Diseñé e implementé la lógica backend para la integración con el sistema de pagos móviles (SINPE Móvil), garantizando flujos de autorización y conciliación.",
      image: "/pj-sinpe.jpeg",
      technologies: ["Next.js", "TypeScript", "Node.js", "AWS", "MySql"],
      liveUrl: "private",
      githubUrl: "private-project",
      category: "Full Stack",
      status: "En producción",
      completion: 100,
    },
    {
      title: "Integración de facturación electrónica",
      description:
        "Implementé el servicio de generación y envío de facturas electrónicas validadas por la DIAN.",
      image: "/pj-factus.png",
      technologies: ["React", "Node.js", "React.js", "MongoDB", "TypeScript"],
      liveUrl: "https://www.youtube.com/watch?v=LI0brGFpdPI",
      githubUrl: "https://www.youtube.com/watch?v=LI0brGFpdPI",
      category: "Web App",
      status: "Beta",
      completion: 100,
    },
    {
      title: "Escuela de Música",
      description:
        "Implementé landing responsive con énfasis en performance y accesibilidad.",
      image: "/pj-music.png",
      technologies: ["JavaScript", "CSS", "HTML"],
      liveUrl: "https://santi-music-school.netlify.app/",
      githubUrl: "https://santi-music-school.netlify.app/",
      category: "Landing Page",
      status: "En producción",
      completion: 100,
    },
  ]

  return (
    <section id="proyectos" ref={sectionRef} className="py-16 sm:py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Círculos flotantes */}
        <div className="absolute top-20 left-10 w-32 h-32 border-2 border-accent/30 rounded-full animate-float" />
        <div
          className="absolute top-40 right-20 w-24 h-24 border-2 border-primary/35 rounded-full animate-float-delayed"
          style={{ animationDelay: "1s" }}
        />
        <div className="absolute bottom-32 left-1/4 w-20 h-20 border-2 border-accent/40 rounded-full animate-float-slow" />

        {/* Triángulos */}
        <div
          className="absolute top-1/3 right-1/3 w-16 h-16 border-l-2 border-b-2 border-primary/30 rotate-45 animate-float"
          style={{ animationDelay: "0.5s" }}
        />
        <div
          className="absolute bottom-1/4 right-10 w-12 h-12 border-r-2 border-t-2 border-accent/35 rotate-12 animate-float-delayed"
          style={{ animationDelay: "1.5s" }}
        />

        {/* Cuadrados */}
        <div className="absolute top-1/2 left-20 w-14 h-14 border-2 border-primary/25 rotate-12 animate-float" />
        <div
          className="absolute bottom-20 right-1/4 w-10 h-10 border-2 border-accent/30 rotate-45 animate-float-delayed"
          style={{ animationDelay: "2s" }}
        />

        <div
          className="absolute top-10 right-1/2 w-6 h-6 bg-accent/20 rotate-45 animate-float-delayed"
          style={{ animationDelay: "2.5s" }}
        />
        <div className="absolute bottom-10 left-1/3 w-8 h-8 bg-primary/15 rounded-full animate-float" />

        {/* Líneas decorativas */}
        <div className="absolute top-1/4 left-1/2 w-20 h-0.5 bg-gradient-to-r from-transparent via-accent/30 to-transparent rotate-12 animate-float" />
        <div
          className="absolute bottom-1/3 right-1/3 w-16 h-0.5 bg-gradient-to-r from-transparent via-primary/25 to-transparent -rotate-12 animate-float-delayed"
          style={{ animationDelay: "1.25s" }}
        />

        {/* Partículas pequeñas existentes */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 bg-accent/50 rounded-full animate-float-delayed"
            style={{
              left: `${15 + i * 10}%`,
              top: `${20 + (i % 4) * 15}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4 font-sans">
            Proyectos Destacados
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto font-sans px-4">
            Experiencias digitales que combinan innovación y funcionalidad
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative animate-fade-in-up h-full w-full`}
              style={{ animationDelay: `${index * 0.2}s` }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-accent/20 via-primary/20 to-accent/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-1000 blur-xl" />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-4/5 h-6 bg-gradient-to-r from-transparent via-accent/30 to-transparent rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-all duration-700" />
              <div className="relative transform transition-all duration-700 ease-out group-hover:scale-[1.02] h-full">
                <Card className="relative bg-card/60 backdrop-blur-xl border border-border/30 rounded-2xl overflow-hidden transition-all duration-700 group-hover:bg-card/80 group-hover:border-accent/40 group-hover:shadow-2xl h-full flex flex-col">
                  <div
                    className={`absolute top-0 left-0 h-1 bg-gradient-to-r from-accent via-primary to-accent transition-all duration-700 ${hoveredProject === index ? "w-full opacity-100" : "w-0 opacity-0"}`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full transition-transform duration-1000 ${hoveredProject === index ? "translate-x-full" : ""}`}
                  />
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-background/90 backdrop-blur-sm text-xs font-medium border border-accent/30 text-accent shadow-lg">
                      {project.category}
                    </Badge>
                  </div>
                  <div
                    className={`absolute top-4 left-4 z-10 transition-all duration-500 ${hoveredProject === index ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}
                  >
                    <div className="flex items-center gap-2 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full border border-border/30">
                      <div
                        className={`w-2 h-2 rounded-full ${project.status === "En producción" ? "bg-green-500" : project.status === "Beta" ? "bg-yellow-500" : "bg-blue-500"} animate-pulse`}
                      />
                      <span className="text-xs font-medium text-foreground">{project.status}</span>
                    </div>
                  </div>
                  <div className="relative h-40 sm:h-48 overflow-hidden flex-shrink-0">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className={`w-full h-full object-cover transition-all duration-700 ${hoveredProject === index ? "scale-110 brightness-110" : "scale-100"}`}
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent transition-all duration-500 ${hoveredProject === index ? "opacity-100" : "opacity-0"}`}
                    />
                  </div>
                  <div className="flex flex-col flex-grow p-4 sm:p-6">
                    <CardHeader className="pb-2 sm:pb-3 relative flex-shrink-0 p-0">
                      <CardTitle className="text-base sm:text-lg font-semibold text-foreground font-sans flex items-start justify-between">
                        <span
                          className={`transition-all duration-300 ${hoveredProject === index ? "text-accent" : ""}`}
                        >
                          {project.title}
                        </span>
                        <div
                          className={`transition-all duration-500 ${hoveredProject === index ? "opacity-100 translate-x-0 translate-y-0" : "opacity-0 translate-x-2 translate-y-2"}`}
                        >
                          <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-accent" />
                        </div>
                      </CardTitle>
                      <CardDescription className="text-muted-foreground text-xs sm:text-sm leading-relaxed font-sans min-h-[2.5rem] sm:min-h-[3rem]">
                        {project.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0 flex flex-col flex-grow p-0">
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6 flex-grow items-start">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className={`text-xs font-sans bg-background/50 border-border/50 text-foreground transition-all duration-300 px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg whitespace-nowrap ${hoveredProject === index
                              ? "bg-accent/20 text-accent border-accent/40 shadow-sm"
                              : "hover:bg-accent/10 hover:border-accent/50"
                              }`}
                            style={{
                              transitionDelay: hoveredProject === index ? `${techIndex * 100}ms` : "0ms",
                            }}
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2 sm:gap-3 mt-auto">
                        <Button
                          size="sm"
                          className={`flex-1 font-sans relative overflow-hidden transition-all duration-500 text-xs sm:text-sm ${hoveredProject === index ? "bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg" : "bg-accent/10 hover:bg-accent/20 text-accent border border-accent/30"}`}
                          asChild
                        >
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink
                              className={`h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 transition-transform duration-300 ${hoveredProject === index ? "rotate-12" : ""}`}
                            />
                            <span>Ver Proyecto</span>
                          </a>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className={`relative overflow-hidden transition-all duration-500 border-border/30 p-2 sm:p-2.5 ${hoveredProject === index ? "border-accent/50 bg-accent/5 shadow-lg" : "hover:bg-accent/5"}`}
                          asChild
                        >
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github
                              className={`h-3 w-3 sm:h-4 sm:w-4 transition-transform duration-300 ${hoveredProject === index ? "scale-110 rotate-12" : ""}`}
                            />
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
