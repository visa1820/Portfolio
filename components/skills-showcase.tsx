"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Code, Database, Zap, Bot, Cloud } from "lucide-react"

const skillCategories = [
  {
    title: "AI/ML Frameworks",
    icon: Brain,
    skills: ["LangChain", "LangGraph", "CrewAI", "AutoGen", "RASA"],
    color: "text-blue-400",
  },
  {
    title: "Programming",
    icon: Code,
    skills: ["Python", "MySQL", "FastAPI", "Streamlit"],
    color: "text-green-400",
  },
  {
    title: "AI Specializations",
    icon: Bot,
    skills: ["RAG Pipelines", "Prompt Engineering", "NLP", "Generative AI", "LLM Integration"],
    color: "text-purple-400",
  },
  {
    title: "Data & Vector Stores",
    icon: Database,
    skills: ["Pinecone", "Chroma", "FAISS", "Vector Databases"],
    color: "text-orange-400",
  },
  {
    title: "Tools & Platforms",
    icon: Zap,
    skills: ["Docker", "Git", "VS Code", "Jupyter", "Postman"],
    color: "text-yellow-400",
  },
  {
    title: "Cloud & Deployment",
    icon: Cloud,
    skills: ["AWS Cloud", "Model Deployment", "API Integration", "Microservices"],
    color: "text-cyan-400",
  },
]

export function SkillsShowcase() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skillCategories.map((category, index) => {
        const IconComponent = category.icon
        return (
          <Card
            key={index}
            className="group hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 border-border/50 hover:border-primary/50"
          >
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className={`p-2 rounded-lg bg-muted ${category.color}`}>
                  <IconComponent className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
