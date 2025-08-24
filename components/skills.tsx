"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Skills() {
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

  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn", "Vue.js", "Astro"],
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express", "TypeScript", "APIs REST", "Java", "MySql", "MongoDB", "PostgreSQL"],
      color: "bg-green-500/10 text-green-600 dark:text-green-400",
    },
    {
      title: "DevOps & Tools",
      skills: ["AWS", "Serverless Framework", "Vercel", "Git", "GitHub Actions"],
      color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    },
    {
      title: "Soft Skills",
      skills: [
        "Liderazgo",
        "Comunicación",
        "Trabajo en Equipo",
        "Resolución de Problemas",
        "Adaptabilidad",
        "Aprendizaje Continuo",
      ],
      color: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
    },
  ]

  return (
    <section id="habilidades" ref={sectionRef} className="py-16 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating circles */}
        <div className="absolute top-1/5 left-1/8 w-20 h-20 border-2 border-accent/20 rounded-full animate-float-slow"></div>
        <div className="absolute top-2/3 right-1/6 w-14 h-14 border border-primary/15 rounded-full animate-float-delayed"></div>
        <div className="absolute top-1/2 left-2/3 w-10 h-10 border border-accent/25 rounded-full animate-float"></div>

        {/* Floating triangles */}
        <div className="absolute top-1/8 right-1/4 w-12 h-12 border-2 border-primary/20 rotate-45 animate-float-delayed"></div>
        <div className="absolute top-4/5 left-1/5 w-8 h-8 border border-accent/30 rotate-12 animate-float-slow"></div>
        <div className="absolute top-1/3 right-1/8 w-6 h-6 border border-primary/25 rotate-45 animate-float"></div>

        {/* Floating squares */}
        <div className="absolute top-3/4 right-2/5 w-10 h-10 border border-primary/15 rotate-45 animate-float"></div>
        <div className="absolute top-1/6 left-1/3 w-14 h-14 border-2 border-accent/10 rotate-12 animate-float-delayed"></div>

        {/* Gradient lines */}
        <div className="absolute top-1/4 left-1/2 w-28 h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent rotate-45 animate-float-slow"></div>
        <div className="absolute top-3/5 right-1/3 w-20 h-0.5 bg-gradient-to-r from-transparent via-accent/25 to-transparent -rotate-45 animate-float"></div>

        {/* Enhanced particles */}
        <div className="absolute top-1/4 left-1/5 w-1.5 h-1.5 bg-accent/20 rounded-full animate-float-slow"></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-primary/25 rounded-full animate-float"></div>
        <div className="absolute top-3/4 left-1/3 w-2 h-2 bg-accent/15 rounded-full animate-float-delayed"></div>
        <div className="absolute top-1/6 right-1/6 w-1.5 h-1.5 bg-primary/20 rounded-full animate-float-slow"></div>
        <div className="absolute top-5/6 right-2/5 w-1 h-1 bg-accent/25 rounded-full animate-float"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div
          className={`text-center mb-12 sm:mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-geist text-primary mb-3 sm:mb-4 md:mb-6">
            Habilidades
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto font-manrope px-4">
            Tecnologías y herramientas que domino para crear soluciones completas y escalables
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card
              key={category.title}
              className={`group hover:shadow-lg transition-all duration-500 hover:-translate-y-2 animate-fade-in-up w-full`}
              style={{ animationDelay: `${categoryIndex * 0.1}s` }}
            >
              <CardHeader className="pb-2 sm:pb-3 p-4 sm:p-6">
                <CardTitle className="text-base sm:text-lg md:text-xl font-geist text-center text-foreground group-hover:text-accent transition-colors">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0">
                <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className={`${category.color} font-manrope hover:scale-105 transition-transform cursor-default animate-scale-in text-xs sm:text-sm px-2 sm:px-3 py-1`}
                      style={{ animationDelay: `${categoryIndex * 0.1 + skillIndex * 0.05}s` }}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
