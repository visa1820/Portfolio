"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Github, Users, FileText, Bot, TrendingUp, Zap, Database } from "lucide-react"

const projects = [
  {
    title: "AI-Powered Resume Screening & Matching System",
    description:
      "Comprehensive end-to-end AI recruitment pipeline using LangGraph multi-agents and CrewAI agents for intelligent resume parsing, JD analysis, and candidate matching.",
    longDescription:
      "Designed and implemented a sophisticated recruitment automation system that revolutionizes the hiring process. The system uses advanced multi-agent architecture to parse bulk resumes, analyze job descriptions, and perform intelligent matching with automated Excel reporting.",
    impact: [
      "60% reduction in screening time",
      "50% decrease in analyst workload",
      "Faster and more accurate hiring decisions",
      "Seamless ERP integration",
    ],
    technologies: [
      "Python",
      "LangGraph",
      "CrewAI",
      "Ollama",
      "Mistral",
      "Llama3",
      "Groq",
      "Perplexity",
      "PyPDF2",
      "openpyxl",
    ],
    category: "AI Automation",
    icon: Users,
    featured: true,
  },
  {
    title: "Document Data Extraction System",
    description:
      "AI-powered document processing pipeline for extracting financial and vendor details from unstructured documents into structured JSON format.",
    longDescription:
      "Developed an intelligent document processing system using LangChain and FAISS for extracting critical information from bank statements and purchase order bills. The system converts unstructured financial documents into structured data with high accuracy.",
    impact: [
      "70% reduction in manual data entry",
      "Improved accuracy of financial records",
      "Automated vendor detail extraction",
      "Structured JSON output for easy integration",
    ],
    technologies: ["Python", "LangChain", "RAG", "FAISS", "OpenAI API", "Perplexity"],
    category: "Document Processing",
    icon: FileText,
    featured: true,
  },
  {
    title: "Rasa Chatbot for Customer Support",
    description:
      "Intelligent customer support chatbot integrated with ERP APIs for automated query handling and workflow management.",
    longDescription:
      "Designed and deployed a sophisticated conversational AI system using Rasa framework. The chatbot seamlessly integrates with existing ERP systems to handle customer queries, automate support workflows, and provide instant responses.",
    impact: [
      "40% improvement in support efficiency",
      "Reduced response time significantly",
      "Automated workflow management",
      "Enhanced customer satisfaction",
    ],
    technologies: ["Python", "Rasa", "FastAPI", "ERP API Integration"],
    category: "Conversational AI",
    icon: Bot,
    featured: false,
  },
]

const additionalProjects = [
  {
    title: "Multi-Agent RAG Pipeline",
    description:
      "Advanced retrieval-augmented generation system with multiple specialized agents for different document types and query patterns.",
    technologies: ["LangChain", "Vector Databases", "Multi-Agent Systems"],
    icon: Database,
  },
  {
    title: "LLM Performance Optimization",
    description:
      "Optimization framework for local LLM deployment with focus on inference speed and resource efficiency.",
    technologies: ["Ollama", "Model Optimization", "Performance Tuning"],
    icon: Zap,
  },
  {
    title: "AI Workflow Automation",
    description: "Comprehensive automation suite for business processes using intelligent agents and decision trees.",
    technologies: ["AutoGen", "Process Automation", "Decision Systems"],
    icon: TrendingUp,
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Innovative AI solutions that deliver measurable business impact through intelligent automation and advanced
            machine learning.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="space-y-8 mb-16">
          {projects
            .filter((project) => project.featured)
            .map((project, index) => {
              const IconComponent = project.icon
              return (
                <Card
                  key={index}
                  className="border-border/50 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-lg bg-primary/10">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-foreground mb-2">{project.title}</CardTitle>
                          <Badge variant="secondary" className="mb-3">
                            {project.category}
                          </Badge>
                          <p className="text-muted-foreground leading-relaxed">{project.longDescription}</p>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Impact Metrics */}
                      <div>
                        <h4 className="font-medium text-foreground mb-3">Key Impact</h4>
                        <div className="space-y-2">
                          {project.impact.map((item, impactIndex) => (
                            <div key={impactIndex} className="flex items-start space-x-2">
                              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-sm text-muted-foreground">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technologies */}
                      <div>
                        <h4 className="font-medium text-foreground mb-3">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, techIndex) => (
                            <Badge key={techIndex} variant="outline" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
        </div>

        {/* Additional Projects Grid */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">Additional Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {additionalProjects.map((project, index) => {
              const IconComponent = project.icon
              return (
                <Card
                  key={index}
                  className="border-border/50 hover:shadow-md hover:shadow-primary/10 transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-3 mb-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground mb-2">{project.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="border-border/50 bg-gradient-to-r from-primary/5 to-accent/5">
            <CardContent className="p-8">
              <h3 className="text-xl font-bold text-foreground mb-4">Interested in Collaboration?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                I'm always excited to work on innovative AI projects that push the boundaries of what's possible. Let's
                discuss how we can create intelligent solutions together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <a href="#contact">Get In Touch</a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="https://github.com/visa1820" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    View GitHub
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
