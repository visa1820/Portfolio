"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react"
import { SkillsShowcase } from "./skills-showcase"

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Passionate about crafting intelligent solutions that bridge the gap between complex AI technologies and
            real-world applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Personal Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-foreground">Professional Summary</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  I'm a driven AI/ML Engineer with hands-on R&D experience in building and deploying intelligent agents.
                  My expertise spans across Python development, LangChain frameworks, and local LLM implementations,
                  with a strong focus on creating scalable and impactful AI solutions.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Currently working at GoodBooks ERP Technology, I've successfully developed AI-powered recruitment and
                  document automation solutions that have significantly improved operational efficiency. My work
                  includes building end-to-end RAG pipelines, implementing multi-agent systems, and converting prototype
                  applications into production-ready microservices.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-foreground">Key Achievements</h3>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">
                      Reduced recruitment screening time by 60% through AI-powered resume matching systems
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">
                      Cut manual data entry effort by 70% with intelligent document processing pipelines
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">
                      Improved customer support efficiency by 40% through integrated chatbot solutions
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground">
                      Successfully deployed multiple production-ready AI microservices with ERP integration
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Education & Info */}
          <div className="space-y-6">
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Education</h3>
                </div>
                <div className="space-y-2">
                  <p className="font-medium text-foreground">Bachelor's Degree</p>
                  <p className="text-sm text-muted-foreground">Electronics And Communication Engineering</p>
                  <p className="text-sm text-muted-foreground">Nehru Institute of Engineering and Technology</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">2021 - 2025</span>
                  </div>
                  <Badge variant="secondary" className="mt-2">
                    CGPA: 8.0/10
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <MapPin className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Location</h3>
                </div>
                <p className="text-muted-foreground">Coimbatore, Tamil Nadu, India</p>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Award className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">Languages</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tamil</span>
                    <Badge variant="secondary">Native</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Telugu</span>
                    <Badge variant="secondary">Native</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">English</span>
                    <Badge variant="secondary">Fluent</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">Technical Skills</h3>
          <SkillsShowcase />
        </div>
      </div>
    </section>
  )
}
