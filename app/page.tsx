import dynamic from "next/dynamic"
import { Navigation } from "@/components/navigation"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { ProjectsSection } from "@/components/projects-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

// 👇 Load Hero3D dynamically with SSR disabled
const Hero3D = dynamic(() => import("@/components/hero-3d"), { ssr: false })

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero3D />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
