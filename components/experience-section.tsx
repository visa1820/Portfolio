"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building, Calendar, MapPin, TrendingUp, Users, Zap } from "lucide-react"

const experience = {
  company: "GoodBooks ERP Technology Pvt. Ltd.",
  position: "AI Developer – Trainee",
  location: "Coimbatore",
  duration: "Mar 2024 - Present",
  description:
    "Leading AI/ML development initiatives focused on automation and intelligent document processing solutions.",
  achievements: [
    {
      title: "AI-Powered Recruitment Solutions",
      description:
        "Developed and deployed comprehensive recruitment automation using AutoGen, LangGraph, CrewAI, and RAG pipelines with multiple LLMs (Ollama, Groq, Grok, Perplexity).",
      impact: "60% reduction in screening time, 50% decrease in analyst workload",
      icon: Users,
    },
    {
      title: "Document Automation Systems",
      description:
        "Implemented intelligent document data extraction for bank statements, supplier bills, and financial records with high accuracy processing.",
      impact: "70% reduction in manual effort, improved data accuracy",
      icon: Zap,
    },
    {
      title: "ERP Chatbot Integration",
      description:
        "Designed and integrated a Rasa chatbot for ERP customer support with seamless API integration and workflow automation.",
      impact: "40% improvement in response efficiency",
      icon: TrendingUp,
    },
    {
      title: "Production Microservices",
      description:
        "Converted prototype Streamlit applications into production-ready FastAPI microservices ensuring modularity, scalability, and ERP integration.",
      impact: "Enhanced system reliability and performance",
      icon: Building,
    },
  ],
  technologies: [
    "Python",
    "LangChain",
    "LangGraph",
    "CrewAI",
    "AutoGen",
    "RASA",
    "FastAPI",
    "Streamlit",
    "Ollama",
    "Groq",
    "Grok",
    "Perplexity",
    "RAG Pipelines",
    "Docker",
    "Git",
    "Linux",
  ],
}

const certifications = [
  {
    title: "SaWiT.AI",
    issuer: "GUVI",
    year: "2024",
  },
  {
    title: "IBM Watson Studio (Machine Learning)",
    issuer: "IBM Certification",
    year: "Mar 2024",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google Certification",
    year: "2024",
  },
  {
    title: "AI/ML Virtual Internship",
    issuer: "Eduskill",
    year: "Mar 2024",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Building intelligent solutions that transform business operations through cutting-edge AI technologies.
          </p>
        </div>

        {/* Main Experience */}
        <Card className="mb-12 border-border/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle className="text-xl text-foreground">{experience.position}</CardTitle>
                <div className="flex items-center space-x-2 text-primary font-medium mt-1">
                  <Building className="h-4 w-4" />
                  <span>{experience.company}</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{experience.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{experience.location}</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6 leading-relaxed">{experience.description}</p>

            {/* Key Achievements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {experience.achievements.map((achievement, index) => {
                const IconComponent = achievement.icon
                return (
                  <div key={index} className="p-4 rounded-lg bg-card border border-border/50">
                    <div className="flex items-start space-x-3">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <IconComponent className="h-4 w-4 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground mb-1">{achievement.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{achievement.description}</p>
                        <Badge variant="secondary" className="text-xs">
                          {achievement.impact}
                        </Badge>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Technologies */}
            <div>
              <h4 className="font-medium text-foreground mb-3">Technologies & Tools</h4>
              <div className="flex flex-wrap gap-2">
                {experience.technologies.map((tech, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">Certifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {certifications.map((cert, index) => (
              <Card
                key={index}
                className="border-border/50 hover:shadow-md hover:shadow-primary/10 transition-all duration-300"
              >
                <CardContent className="p-4">
                  <div className="text-center">
                    <h4 className="font-medium text-foreground mb-2 text-sm">{cert.title}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{cert.issuer}</p>
                    <Badge variant="secondary" className="text-xs">
                      {cert.year}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
