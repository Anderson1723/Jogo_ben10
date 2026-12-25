"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const bonesData = [
  { id: "cranio", name: "Crânio", description: "O crânio protege o cérebro e é formado por 22 ossos. É a estrutura óssea mais importante da cabeça." },
  { id: "mandibula", name: "Mandíbula", description: "A mandíbula é o único osso móvel do crânio. Permite mastigação e fala." },
  { id: "coluna-cervical", name: "Coluna Cervical", description: "A coluna cervical tem 7 vértebras e suporta a cabeça, permitindo movimentos do pescoço." },
  { id: "clavicula", name: "Clavícula", description: "A clavícula conecta o braço ao tronco. É um dos ossos mais fraturados." },
  { id: "costelas", name: "Costelas", description: "As 24 costelas protegem o coração e pulmões. Formam a caixa torácica." },
  { id: "coluna-toracica", name: "Coluna Torácica", description: "A coluna torácica tem 12 vértebras conectadas às costelas." },
  { id: "coluna-lombar", name: "Coluna Lombar", description: "A coluna lombar tem 5 vértebras e suporta a maior parte do peso do corpo." },
  { id: "pelve", name: "Pelve", description: "A pelve conecta a coluna às pernas e protege órgãos reprodutivos." },
  { id: "umero", name: "Úmero", description: "O úmero é o osso do braço, conectando ombro ao cotovelo." },
  { id: "radio-ulna", name: "Rádio e Ulna", description: "O rádio e ulna formam o antebraço, permitindo rotação da mão." },
  { id: "mao", name: "Mão", description: "A mão tem 27 ossos incluindo carpos, metacarpos e falanges." },
  { id: "femur", name: "Fêmur", description: "O fêmur é o osso mais longo e forte do corpo humano." },
  { id: "tibia-fibula", name: "Tíbia e Fíbula", description: "A tíbia e fíbula formam a perna, suportando o peso do corpo." },
  { id: "pe", name: "Pé", description: "O pé tem 26 ossos e permite locomoção e equilíbrio." },
]

const organsData = [
  { id: "cerebro", name: "Cérebro", description: "O cérebro controla pensamento, memória, emoções e todas as funções do corpo. Pesa cerca de 1,4 kg." },
  { id: "olhos", name: "Olhos", description: "Os olhos são responsáveis pela visão, captando luz e enviando sinais ao cérebro." },
  { id: "coracao", name: "Coração", description: "O coração bombeia sangue para todo o corpo, batendo cerca de 100.000 vezes por dia." },
  { id: "pulmoes", name: "Pulmões", description: "Os pulmões são responsáveis pela respiração, trocando oxigênio por gás carbônico." },
  { id: "figado", name: "Fígado", description: "O fígado processa nutrientes, produz bile e desintoxica o sangue. É o maior órgão interno." },
  { id: "estomago", name: "Estômago", description: "O estômago digere alimentos com ácido gástrico e enzimas." },
  { id: "pancreas", name: "Pâncreas", description: "O pâncreas produz insulina e enzimas digestivas essenciais." },
  { id: "intestino-delgado", name: "Intestino Delgado", description: "O intestino delgado absorve nutrientes. Tem cerca de 6 metros de comprimento." },
  { id: "intestino-grosso", name: "Intestino Grosso", description: "O intestino grosso absorve água e forma fezes. Tem cerca de 1,5 metro." },
  { id: "rins", name: "Rins", description: "Os rins filtram o sangue, removendo toxinas e produzindo urina. Filtram cerca de 180 litros por dia." },
  { id: "bexiga", name: "Bexiga", description: "A bexiga armazena urina até ser eliminada. Pode armazenar até 500ml." },
  { id: "baco", name: "Baço", description: "O baço filtra o sangue e faz parte do sistema imunológico." },
]

interface AnatomySidebarProps {
  viewMode: "bones" | "organs"
  selectedId: string | null
  onSelect: (item: { id: string; name: string; description: string }) => void
}

export function AnatomySidebar({ viewMode, selectedId, onSelect }: AnatomySidebarProps) {
  const data = viewMode === "bones" ? bonesData : organsData

  return (
    <div className="w-64 bg-card/95 backdrop-blur-sm border-r border-border flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <h2 className={cn(
          "font-bold text-lg",
          viewMode === "bones" ? "text-primary" : "text-accent"
        )}>
          {viewMode === "bones" ? "Sistema Esquelético" : "Órgãos Internos"}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          {data.length} {viewMode === "bones" ? "ossos" : "órgãos"} principais
        </p>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-2">
          {data.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={cn(
                "w-full justify-start mb-1 h-auto py-3 px-3 text-left",
                selectedId === item.id 
                  ? viewMode === "bones"
                    ? "bg-primary/20 text-primary border-l-2 border-primary"
                    : "bg-accent/20 text-accent border-l-2 border-accent"
                  : "hover:bg-muted/50"
              )}
              onClick={() => onSelect(item)}
            >
              <span className="font-medium">{item.name}</span>
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
