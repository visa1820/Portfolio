"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Float, Environment, PerspectiveCamera } from "@react-three/drei"
import { Suspense, useRef } from "react"
import * as THREE from 'three'  // Changed from 'type { Mesh }' to full import
import { Button } from "@/components/ui/button"
import { ChevronDown, Download, ExternalLink } from "lucide-react"

function AIBrain() {
  const meshRef = useRef<THREE.Mesh>(null)  // Changed Mesh to THREE.Mesh

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.2, 1]} />
        <meshStandardMaterial color="#00d4ff" wireframe transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#00d4ff" transparent opacity={0.3} emissive="#00d4ff" emissiveIntensity={0.2} />
      </mesh>
    </Float>
  )
}

function FloatingElements() {
  const positions = [
    [-3, 2, -2],
    [3, -1, -1],
    [-2, -2, 1],
    [2.5, 1.5, 0.5],
    [-1.5, 3, -0.5],
  ]

  return (
    <>
      {positions.map((position, index) => (
        <Float key={index} speed={0.5 + index * 0.2} rotationIntensity={0.5} floatIntensity={0.3}>
          <mesh position={position as [number, number, number]}>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
            <meshStandardMaterial
              color="#00d4ff"
              transparent
              opacity={0.6}
              emissive="#00d4ff"
              emissiveIntensity={0.1}
            />
          </mesh>
        </Float>
      ))}
    </>
  )
}

function Scene3D() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />

      <AIBrain />
      <FloatingElements />

      <Environment preset="night" />
    </>
  )
}

export default function Hero3D() {
  const scrollToAbout = () => {
    const element = document.getElementById("about")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <Suspense fallback={null}>
            <Scene3D />
          </Suspense>
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-balance">
              <span className="text-foreground">Visa P</span>
            </h1>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-primary">
              AI Developer & Machine Learning Engineer
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Driven AI/ML Engineer with R&D experience building and deploying intelligent agents using Python,
              LangChain, and local LLMs. Specializing in RAG pipelines, automation, and scalable AI solutions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="group" onClick={scrollToAbout}>
              View My Work
              <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/resume.pdf" download className="flex items-center">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center mt-12">
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">60%</div>
              <div className="text-sm text-muted-foreground">Screening Time Reduced</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">70%</div>
              <div className="text-sm text-muted-foreground">Manual Effort Cut</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">40%</div>
              <div className="text-sm text-muted-foreground">Support Efficiency Improved</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">0.6+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <button
          onClick={scrollToAbout}
          className="animate-bounce text-muted-foreground hover:text-primary transition-colors"
        >
          <ChevronDown className="h-6 w-6" />
        </button>
      </div>

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />
    </section>
  )
}