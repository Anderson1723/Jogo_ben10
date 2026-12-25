"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, Info, Bone, Heart } from "lucide-react"

interface InfoPanelProps {
  name: string
  description: string
  viewMode: "bones" | "organs"
  onClose: () => void
}

export function InfoPanel({ name, description, viewMode, onClose }: InfoPanelProps) {
  return (
    <Card className="w-full max-w-md bg-card/95 backdrop-blur-sm border-primary/30 shadow-2xl">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${viewMode === "bones" ? "bg-amber-500/20" : "bg-red-500/20"}`}>
              {viewMode === "bones" ? (
                <Bone className="w-5 h-5 text-amber-400" />
              ) : (
                <Heart className="w-5 h-5 text-red-400" />
              )}
            </div>
            <CardTitle className="text-xl text-foreground">{name}</CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
          <p className="text-foreground/90 leading-relaxed">{description}</p>
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground">
            💡 Dica: Clique em outras partes do corpo para aprender mais!
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
