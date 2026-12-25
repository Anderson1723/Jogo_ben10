"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { InfoPanel } from "@/components/info-panel"
import { AnatomyQuiz } from "@/components/anatomy-quiz"
import { AnatomySidebar } from "@/components/anatomy-sidebar"
import { Bone, Heart, Gamepad2, RotateCcw, ZoomIn, ZoomOut, Menu, X } from "lucide-react"

const Scene = dynamic(() => import("@/components/scene").then((mod) => mod.Scene), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="mt-4 text-foreground text-lg">Carregando modelo 3D...</p>
      </div>
    </div>
  ),
})

export default function HomePage() {
  const [viewMode, setViewMode] = useState<"bones" | "organs">("bones")
  const [selectedPart, setSelectedPart] = useState<{ id: string; name: string; description: string } | null>(null)
  const [showQuiz, setShowQuiz] = useState(false)
  const [showSidebar, setShowSidebar] = useState(true)

  const handlePartClick = (name: string, description: string) => {
    setSelectedPart({ id: name.toLowerCase().replace(/\s+/g, "-"), name, description })
  }

  const handleSidebarSelect = (item: { id: string; name: string; description: string }) => {
    setSelectedPart(item)
  }

  const handleCloseInfo = () => {
    setSelectedPart(null)
  }

  return (
    <main className="w-full h-screen bg-background overflow-hidden flex">
      {/* Sidebar - Desktop */}
      <div className={`hidden md:block transition-all duration-300 ${showSidebar ? "w-64" : "w-0 overflow-hidden"}`}>
        <AnatomySidebar 
          viewMode={viewMode} 
          selectedId={selectedPart?.id || null} 
          onSelect={handleSidebarSelect} 
        />
      </div>

      {/* Mobile Sidebar */}
      {showSidebar && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div className="w-64 h-full">
            <AnatomySidebar 
              viewMode={viewMode} 
              selectedId={selectedPart?.id || null} 
              onSelect={(item) => {
                handleSidebarSelect(item)
                setShowSidebar(false)
              }} 
            />
          </div>
          <div 
            className="flex-1 bg-background/50 backdrop-blur-sm"
            onClick={() => setShowSidebar(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 relative">
        {/* Header */}
        <header className="absolute top-0 left-0 right-0 z-20 p-4 md:p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                size="icon" 
                className="md:hidden bg-card/80"
                onClick={() => setShowSidebar(true)}
              >
                <Menu className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                className="hidden md:flex bg-card/80"
                onClick={() => setShowSidebar(!showSidebar)}
              >
                {showSidebar ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </Button>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
                  Anatomia <span className="text-primary">3D</span>
                </h1>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Explore o corpo humano
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant={viewMode === "bones" ? "default" : "outline"}
                onClick={() => {
                  setViewMode("bones")
                  setSelectedPart(null)
                }}
                size="sm"
                className="gap-2"
              >
                <Bone className="w-4 h-4" />
                Ossos
              </Button>
              <Button
                variant={viewMode === "organs" ? "default" : "outline"}
                onClick={() => {
                  setViewMode("organs")
                  setSelectedPart(null)
                }}
                size="sm"
                className="gap-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground data-[variant=default]:bg-accent"
              >
                <Heart className="w-4 h-4" />
                Órgãos
              </Button>
              <Button
                variant="secondary"
                onClick={() => setShowQuiz(true)}
                size="sm"
                className="gap-2"
              >
                <Gamepad2 className="w-4 h-4" />
                Quiz
              </Button>
            </div>
          </div>
        </header>

        {/* 3D Canvas */}
        <div className="w-full h-full">
          <Scene viewMode={viewMode} onPartClick={handlePartClick} selectedPart={selectedPart?.name || null} />
        </div>

        {/* Controls */}
        <div className="absolute bottom-8 right-4 md:right-8 z-10 flex flex-col gap-2">
          <Button variant="outline" size="icon" className="bg-card/80 backdrop-blur-sm" title="Zoom In">
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="bg-card/80 backdrop-blur-sm" title="Zoom Out">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            className="bg-card/80 backdrop-blur-sm"
            onClick={() => window.location.reload()}
            title="Resetar Visualização"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>

        {/* Info Panel */}
        {selectedPart && !showQuiz && (
          <div className="absolute bottom-24 md:bottom-8 left-4 md:left-8 z-10 max-w-md">
            <InfoPanel
              name={selectedPart.name}
              description={selectedPart.description}
              viewMode={viewMode}
              onClose={handleCloseInfo}
            />
          </div>
        )}

        {/* Footer Stats */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
          <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
            <CardContent className="py-2 px-4 flex items-center gap-4 md:gap-6 text-xs md:text-sm">
              <div className="flex items-center gap-2">
                <Bone className="w-4 h-4 text-primary" />
                <span className="text-muted-foreground">206 ossos</span>
              </div>
              <div className="w-px h-4 bg-border" />
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-accent" />
                <span className="text-muted-foreground">78 órgãos</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quiz Modal */}
      {showQuiz && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
          <AnatomyQuiz onClose={() => setShowQuiz(false)} />
        </div>
      )}
    </main>
  )
}
