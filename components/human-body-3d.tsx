"use client"

import { useRef, useState } from "react"
import { useFrame } from "@react-three/fiber"
import { Html } from "@react-three/drei"
import * as THREE from "three"

interface BodyPartProps {
  position: [number, number, number]
  scale?: [number, number, number]
  color: string
  name: string
  description: string
  onClick: (name: string, description: string) => void
  geometryType: string
  rotation?: [number, number, number]
  selected?: boolean
}

function createSkullGeometry(): THREE.BufferGeometry {
  const group = new THREE.Group()
  
  // Cranium - main skull
  const craniumGeom = new THREE.SphereGeometry(0.5, 32, 32)
  craniumGeom.scale(1, 1.1, 1)
  
  return craniumGeom
}

function createRibcageGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape()
  shape.ellipse(0, 0, 0.6, 0.8, 0, Math.PI * 2, false, 0)
  
  const extrudeSettings = {
    steps: 1,
    depth: 0.4,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 3
  }
  
  return new THREE.ExtrudeGeometry(shape, extrudeSettings)
}

function createHeartGeometry(): THREE.BufferGeometry {
  const x = 0, y = 0
  const heartShape = new THREE.Shape()
  
  heartShape.moveTo(x + 0.25, y + 0.25)
  heartShape.bezierCurveTo(x + 0.25, y + 0.25, x + 0.2, y, x, y)
  heartShape.bezierCurveTo(x - 0.3, y, x - 0.3, y + 0.35, x - 0.3, y + 0.35)
  heartShape.bezierCurveTo(x - 0.3, y + 0.55, x - 0.1, y + 0.77, x + 0.25, y + 0.95)
  heartShape.bezierCurveTo(x + 0.6, y + 0.77, x + 0.8, y + 0.55, x + 0.8, y + 0.35)
  heartShape.bezierCurveTo(x + 0.8, y + 0.35, x + 0.8, y, x + 0.5, y)
  heartShape.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25)
  
  const extrudeSettings = {
    steps: 2,
    depth: 0.3,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 3
  }
  
  return new THREE.ExtrudeGeometry(heartShape, extrudeSettings)
}

function createLungGeometry(isRight: boolean): THREE.BufferGeometry {
  const lungShape = new THREE.Shape()
  
  if (isRight) {
    lungShape.moveTo(0, 0)
    lungShape.bezierCurveTo(0.4, 0, 0.5, 0.3, 0.5, 0.5)
    lungShape.bezierCurveTo(0.5, 0.8, 0.3, 1, 0, 1)
    lungShape.bezierCurveTo(-0.2, 0.9, -0.25, 0.5, -0.2, 0.3)
    lungShape.bezierCurveTo(-0.15, 0.1, 0, 0, 0, 0)
  } else {
    lungShape.moveTo(0, 0)
    lungShape.bezierCurveTo(-0.35, 0, -0.45, 0.3, -0.45, 0.5)
    lungShape.bezierCurveTo(-0.45, 0.8, -0.25, 1, 0, 1)
    lungShape.bezierCurveTo(0.15, 0.9, 0.2, 0.5, 0.15, 0.3)
    lungShape.bezierCurveTo(0.1, 0.1, 0, 0, 0, 0)
  }
  
  const extrudeSettings = {
    steps: 2,
    depth: 0.35,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2
  }
  
  return new THREE.ExtrudeGeometry(lungShape, extrudeSettings)
}

function createLiverGeometry(): THREE.BufferGeometry {
  const liverShape = new THREE.Shape()
  
  liverShape.moveTo(0, 0)
  liverShape.bezierCurveTo(0.5, 0, 0.7, 0.2, 0.6, 0.4)
  liverShape.bezierCurveTo(0.5, 0.6, 0.2, 0.5, 0, 0.45)
  liverShape.bezierCurveTo(-0.3, 0.4, -0.4, 0.2, -0.3, 0.1)
  liverShape.bezierCurveTo(-0.2, 0, 0, 0, 0, 0)
  
  const extrudeSettings = {
    steps: 2,
    depth: 0.25,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 2
  }
  
  return new THREE.ExtrudeGeometry(liverShape, extrudeSettings)
}

function createBrainGeometry(): THREE.BufferGeometry {
  const geometry = new THREE.SphereGeometry(0.5, 32, 32)
  
  const positions = geometry.attributes.position
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i)
    const y = positions.getY(i)
    const z = positions.getZ(i)
    
    // Add wrinkles/folds to simulate brain texture
    const noise = Math.sin(x * 15) * 0.02 + Math.sin(y * 12) * 0.02 + Math.sin(z * 10) * 0.015
    
    positions.setX(i, x + noise * x)
    positions.setY(i, y * 0.85 + noise * y)
    positions.setZ(i, z * 0.9 + noise * z)
  }
  
  geometry.computeVertexNormals()
  return geometry
}

function createKidneyGeometry(): THREE.BufferGeometry {
  const kidneyShape = new THREE.Shape()
  
  kidneyShape.moveTo(0, -0.3)
  kidneyShape.bezierCurveTo(0.2, -0.3, 0.25, -0.1, 0.25, 0.1)
  kidneyShape.bezierCurveTo(0.25, 0.25, 0.15, 0.35, 0, 0.35)
  kidneyShape.bezierCurveTo(-0.1, 0.35, -0.15, 0.25, -0.1, 0.15)
  kidneyShape.bezierCurveTo(-0.05, 0.05, -0.05, -0.05, -0.1, -0.15)
  kidneyShape.bezierCurveTo(-0.15, -0.25, -0.1, -0.3, 0, -0.3)
  
  const extrudeSettings = {
    steps: 2,
    depth: 0.15,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2
  }
  
  return new THREE.ExtrudeGeometry(kidneyShape, extrudeSettings)
}

function createStomachGeometry(): THREE.BufferGeometry {
  const stomachShape = new THREE.Shape()
  
  stomachShape.moveTo(0, 0.3)
  stomachShape.bezierCurveTo(0.3, 0.3, 0.4, 0.1, 0.35, -0.1)
  stomachShape.bezierCurveTo(0.3, -0.3, 0.1, -0.4, -0.1, -0.35)
  stomachShape.bezierCurveTo(-0.3, -0.3, -0.35, -0.1, -0.3, 0.1)
  stomachShape.bezierCurveTo(-0.25, 0.25, -0.1, 0.3, 0, 0.3)
  
  const extrudeSettings = {
    steps: 2,
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2
  }
  
  return new THREE.ExtrudeGeometry(stomachShape, extrudeSettings)
}

function createVertebra(): THREE.BufferGeometry {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0)
  shape.lineTo(0.1, 0.05)
  shape.lineTo(0.15, 0.15)
  shape.lineTo(0.1, 0.2)
  shape.lineTo(0, 0.15)
  shape.lineTo(-0.1, 0.2)
  shape.lineTo(-0.15, 0.15)
  shape.lineTo(-0.1, 0.05)
  shape.lineTo(0, 0)
  
  const extrudeSettings = {
    steps: 1,
    depth: 0.08,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 1
  }
  
  return new THREE.ExtrudeGeometry(shape, extrudeSettings)
}

function BodyPart({
  position,
  scale = [1, 1, 1],
  color,
  name,
  description,
  onClick,
  geometryType,
  rotation = [0, 0, 0],
  selected = false,
}: BodyPartProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const timeRef = useRef(0)

  useFrame((_, delta) => {
    timeRef.current += delta
    if (meshRef.current) {
      const targetScale = hovered || selected 
        ? new THREE.Vector3(scale[0] * 1.08, scale[1] * 1.08, scale[2] * 1.08)
        : new THREE.Vector3(scale[0], scale[1], scale[2])
      meshRef.current.scale.lerp(targetScale, 0.1)
      
      if (selected) {
        meshRef.current.rotation.y = Math.sin(timeRef.current * 2) * 0.1
      }
    }
  })

  const getGeometry = () => {
    switch (geometryType) {
      case "skull":
        return createSkullGeometry()
      case "brain":
        return createBrainGeometry()
      case "heart":
        return createHeartGeometry()
      case "lung-left":
        return createLungGeometry(false)
      case "lung-right":
        return createLungGeometry(true)
      case "liver":
        return createLiverGeometry()
      case "kidney":
        return createKidneyGeometry()
      case "stomach":
        return createStomachGeometry()
      case "ribcage":
        return createRibcageGeometry()
      case "vertebra":
        return createVertebra()
      case "sphere":
        return new THREE.SphereGeometry(0.5, 32, 24)
      case "cylinder":
        return new THREE.CylinderGeometry(0.25, 0.25, 1, 24)
      case "capsule":
        return new THREE.CapsuleGeometry(0.2, 0.6, 8, 16)
      case "box":
        return new THREE.BoxGeometry(1, 1, 1, 4, 4, 4)
      case "pelvis":
        const pelvisGeom = new THREE.TorusGeometry(0.4, 0.15, 16, 32, Math.PI)
        return pelvisGeom
      case "femur":
        return new THREE.CapsuleGeometry(0.12, 1.0, 8, 16)
      case "tibia":
        return new THREE.CapsuleGeometry(0.1, 0.8, 8, 16)
      case "humerus":
        return new THREE.CapsuleGeometry(0.1, 0.7, 8, 16)
      case "hand":
        return new THREE.BoxGeometry(0.3, 0.4, 0.1, 3, 4, 2)
      case "foot":
        return new THREE.BoxGeometry(0.25, 0.1, 0.45, 3, 2, 4)
      case "eye":
        return new THREE.SphereGeometry(0.08, 24, 24)
      case "intestine":
        const tubeGeom = new THREE.TorusGeometry(0.3, 0.1, 16, 32)
        return tubeGeom
      case "bladder":
        const bladderGeom = new THREE.SphereGeometry(0.15, 24, 24)
        bladderGeom.scale(1, 1.2, 0.9)
        return bladderGeom
      case "pancreas":
        return new THREE.CapsuleGeometry(0.08, 0.4, 8, 16)
      case "spleen":
        const spleenGeom = new THREE.SphereGeometry(0.12, 24, 24)
        spleenGeom.scale(1, 1.5, 0.8)
        return spleenGeom
      default:
        return new THREE.SphereGeometry(0.5, 32, 32)
    }
  }

  const isHighlighted = hovered || selected

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation()
        onClick(name, description)
      }}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
        document.body.style.cursor = "pointer"
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = "default"
      }}
      geometry={getGeometry()}
    >
      <meshPhysicalMaterial
        color={isHighlighted ? "#00ffff" : color}
        transparent
        opacity={isHighlighted ? 0.95 : 0.85}
        emissive={isHighlighted ? "#00ffff" : color}
        emissiveIntensity={isHighlighted ? 0.4 : 0.15}
        roughness={0.3}
        metalness={0.1}
        clearcoat={0.3}
        clearcoatRoughness={0.2}
      />
      {hovered && (
        <Html position={[0, 0.6, 0]} center distanceFactor={8}>
          <div className="bg-background/95 backdrop-blur-md px-4 py-2 rounded-xl border-2 border-primary shadow-lg shadow-primary/20 whitespace-nowrap animate-in fade-in zoom-in duration-200">
            <span className="text-primary font-bold text-base">{name}</span>
          </div>
        </Html>
      )}
    </mesh>
  )
}

interface HumanBody3DProps {
  viewMode: "bones" | "organs"
  onPartClick: (name: string, description: string) => void
  selectedPart?: string | null
}

export function HumanBody3D({ viewMode, onPartClick, selectedPart }: HumanBody3DProps) {
  const groupRef = useRef<THREE.Group>(null)
  const timeRef = useRef(0)

  useFrame((_, delta) => {
    timeRef.current += delta
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(timeRef.current * 0.15) * 0.08
    }
  })

  const bones = [
    { name: "Cranio", position: [0, 2.3, 0] as [number, number, number], scale: [0.75, 0.85, 0.8] as [number, number, number], geometryType: "skull", description: "O cranio protege o cerebro e e formado por 22 ossos. E a estrutura ossea mais importante da cabeca, incluindo os ossos frontal, parietal, temporal e occipital." },
    { name: "Mandibula", position: [0, 1.75, 0.15] as [number, number, number], scale: [0.4, 0.2, 0.25] as [number, number, number], geometryType: "box", description: "A mandibula e o unico osso movel do cranio. Permite mastigacao, fala e expressoes faciais. Contem 16 dentes na parte inferior." },
    { name: "Coluna Cervical", position: [0, 1.5, -0.05] as [number, number, number], scale: [0.5, 0.8, 0.5] as [number, number, number], geometryType: "cylinder", description: "A coluna cervical tem 7 vertebras (C1-C7) e suporta a cabeca, permitindo movimentos do pescoco. A primeira vertebra (atlas) permite acenar sim." },
    { name: "Clavicula Esquerda", position: [-0.55, 1.15, 0.1] as [number, number, number], scale: [0.7, 0.12, 0.12] as [number, number, number], geometryType: "cylinder", rotation: [0, 0, 0.4] as [number, number, number], description: "A clavicula conecta o braco ao tronco. E um dos ossos mais frequentemente fraturados do corpo humano." },
    { name: "Clavicula Direita", position: [0.55, 1.15, 0.1] as [number, number, number], scale: [0.7, 0.12, 0.12] as [number, number, number], geometryType: "cylinder", rotation: [0, 0, -0.4] as [number, number, number], description: "A clavicula conecta o braco ao tronco. Funciona como um suporte entre o ombro e o esterno." },
    { name: "Caixa Toracica", position: [0, 0.5, 0] as [number, number, number], scale: [0.9, 0.65, 0.55] as [number, number, number], geometryType: "ribcage", rotation: [-Math.PI/2, 0, 0] as [number, number, number], description: "As 24 costelas (12 pares) protegem o coracao e pulmoes. Formam a caixa toracica junto com o esterno e as vertebras toracicas." },
    { name: "Esterno", position: [0, 0.55, 0.25] as [number, number, number], scale: [0.15, 0.7, 0.08] as [number, number, number], geometryType: "box", description: "O esterno e o osso central do peito onde as costelas se conectam. Protege o coracao e grandes vasos sanguineos." },
    { name: "Coluna Toracica", position: [0, 0.5, -0.2] as [number, number, number], scale: [0.3, 1.1, 0.3] as [number, number, number], geometryType: "cylinder", description: "A coluna toracica tem 12 vertebras (T1-T12) conectadas as costelas. Fornece estabilidade ao tronco." },
    { name: "Coluna Lombar", position: [0, -0.35, -0.12] as [number, number, number], scale: [0.35, 0.6, 0.35] as [number, number, number], geometryType: "cylinder", description: "A coluna lombar tem 5 vertebras (L1-L5) e suporta a maior parte do peso do corpo. E a regiao mais comum de dor nas costas." },
    { name: "Pelve", position: [0, -0.85, 0.05] as [number, number, number], scale: [1.4, 0.7, 0.9] as [number, number, number], geometryType: "pelvis", rotation: [Math.PI/2, 0, 0] as [number, number, number], description: "A pelve conecta a coluna as pernas e protege orgaos reprodutivos e bexiga. E diferente em homens e mulheres." },
    { name: "Sacro", position: [0, -0.9, -0.15] as [number, number, number], scale: [0.4, 0.35, 0.2] as [number, number, number], geometryType: "box", description: "O sacro e formado por 5 vertebras fundidas. Conecta a coluna a pelve e transmite peso para as pernas." },
    { name: "Umero Esquerdo", position: [-0.95, 0.5, 0] as [number, number, number], scale: [1.2, 1.4, 1.2] as [number, number, number], geometryType: "humerus", description: "O umero e o osso do braco superior, conectando o ombro ao cotovelo. Permite rotacao e flexao do braco." },
    { name: "Umero Direito", position: [0.95, 0.5, 0] as [number, number, number], scale: [1.2, 1.4, 1.2] as [number, number, number], geometryType: "humerus", description: "O umero e o osso mais longo do membro superior. Sua cabeca redonda articula com a escapula." },
    { name: "Radio e Ulna Esq", position: [-1.05, -0.25, 0.05] as [number, number, number], scale: [1.0, 1.3, 1.0] as [number, number, number], geometryType: "tibia", description: "O radio e ulna formam o antebraco, permitindo rotacao da mao (pronacao e supinacao)." },
    { name: "Radio e Ulna Dir", position: [1.05, -0.25, 0.05] as [number, number, number], scale: [1.0, 1.3, 1.0] as [number, number, number], geometryType: "tibia", description: "O radio esta do lado do polegar, a ulna do lado do mindinho. Juntos permitem movimentos complexos." },
    { name: "Mao Esquerda", position: [-1.15, -0.95, 0.1] as [number, number, number], scale: [1.0, 1.0, 1.0] as [number, number, number], geometryType: "hand", description: "A mao tem 27 ossos: 8 carpos, 5 metacarpos e 14 falanges. Permite movimentos finos e precisos." },
    { name: "Mao Direita", position: [1.15, -0.95, 0.1] as [number, number, number], scale: [1.0, 1.0, 1.0] as [number, number, number], geometryType: "hand", description: "Os ossos da mao sao altamente articulados, permitindo pegar objetos e fazer gestos complexos." },
    { name: "Femur Esquerdo", position: [-0.35, -1.65, 0] as [number, number, number], scale: [1.3, 1.5, 1.3] as [number, number, number], geometryType: "femur", description: "O femur e o osso mais longo e forte do corpo humano. Suporta todo o peso do corpo ao andar." },
    { name: "Femur Direito", position: [0.35, -1.65, 0] as [number, number, number], scale: [1.3, 1.5, 1.3] as [number, number, number], geometryType: "femur", description: "O femur pode suportar ate 30 vezes o peso do corpo. Sua cabeca redonda articula com a pelve." },
    { name: "Patela Esquerda", position: [-0.35, -2.35, 0.15] as [number, number, number], scale: [0.25, 0.25, 0.15] as [number, number, number], geometryType: "sphere", description: "A patela (rotula) protege a articulacao do joelho e melhora a alavanca do quadriceps." },
    { name: "Patela Direita", position: [0.35, -2.35, 0.15] as [number, number, number], scale: [0.25, 0.25, 0.15] as [number, number, number], geometryType: "sphere", description: "A patela e o maior osso sesamoide do corpo, embutido no tendao do quadriceps." },
    { name: "Tibia e Fibula Esq", position: [-0.35, -3.1, 0] as [number, number, number], scale: [1.2, 1.4, 1.2] as [number, number, number], geometryType: "tibia", description: "A tibia (canela) suporta peso, a fibula fornece estabilidade lateral. Juntas formam a perna." },
    { name: "Tibia e Fibula Dir", position: [0.35, -3.1, 0] as [number, number, number], scale: [1.2, 1.4, 1.2] as [number, number, number], geometryType: "tibia", description: "A tibia e o segundo maior osso do corpo. A fibula nao suporta peso significativo." },
    { name: "Pe Esquerdo", position: [-0.35, -3.95, 0.15] as [number, number, number], scale: [1.0, 1.0, 1.0] as [number, number, number], geometryType: "foot", description: "O pe tem 26 ossos, 33 articulacoes e mais de 100 musculos. Permite locomocao e equilibrio." },
    { name: "Pe Direito", position: [0.35, -3.95, 0.15] as [number, number, number], scale: [1.0, 1.0, 1.0] as [number, number, number], geometryType: "foot", description: "Os ossos do pe formam arcos que absorvem impacto e distribuem peso ao caminhar e correr." },
  ]

  const organs = [
    { name: "Cerebro", position: [0, 2.3, 0] as [number, number, number], scale: [0.95, 0.8, 0.9] as [number, number, number], geometryType: "brain", description: "O cerebro controla pensamento, memoria, emocoes e todas as funcoes do corpo. Pesa cerca de 1,4 kg e tem aproximadamente 86 bilhoes de neuronios." },
    { name: "Olho Esquerdo", position: [-0.22, 2.05, 0.38] as [number, number, number], scale: [1.0, 1.0, 1.0] as [number, number, number], geometryType: "eye", description: "Os olhos captam luz e a convertem em sinais eletricos enviados ao cerebro. Podem distinguir cerca de 10 milhoes de cores." },
    { name: "Olho Direito", position: [0.22, 2.05, 0.38] as [number, number, number], scale: [1.0, 1.0, 1.0] as [number, number, number], geometryType: "eye", description: "O olho humano pode processar 36.000 bits de informacao por hora e pisca em media 17 vezes por minuto." },
    { name: "Coracao", position: [0.12, 0.65, 0.15] as [number, number, number], scale: [0.35, 0.35, 0.35] as [number, number, number], geometryType: "heart", rotation: [0, 0, Math.PI] as [number, number, number], description: "O coracao bombeia sangue para todo o corpo, batendo cerca de 100.000 vezes por dia. Em uma vida, bombeia bilhoes de litros de sangue." },
    { name: "Pulmao Esquerdo", position: [-0.4, 0.55, 0.05] as [number, number, number], scale: [0.55, 0.55, 0.5] as [number, number, number], geometryType: "lung-left", rotation: [-Math.PI/2, 0, 0] as [number, number, number], description: "O pulmao esquerdo tem 2 lobos e e menor para acomodar o coracao. Realiza trocas gasosas vitais." },
    { name: "Pulmao Direito", position: [0.45, 0.55, 0.05] as [number, number, number], scale: [0.6, 0.6, 0.55] as [number, number, number], geometryType: "lung-right", rotation: [-Math.PI/2, 0, 0] as [number, number, number], description: "O pulmao direito e maior, com 3 lobos. Juntos, os pulmoes processam cerca de 10.000 litros de ar por dia." },
    { name: "Figado", position: [0.35, -0.05, 0.12] as [number, number, number], scale: [1.0, 0.8, 0.8] as [number, number, number], geometryType: "liver", rotation: [-Math.PI/2, 0, -0.2] as [number, number, number], description: "O figado processa nutrientes, produz bile e desintoxica o sangue. E o maior orgao interno, pesando cerca de 1,5 kg." },
    { name: "Estomago", position: [-0.2, -0.05, 0.18] as [number, number, number], scale: [0.6, 0.5, 0.5] as [number, number, number], geometryType: "stomach", rotation: [-Math.PI/2, 0, 0.3] as [number, number, number], description: "O estomago digere alimentos com acido gastrico e enzimas. Pode expandir para armazenar ate 1,5 litros de comida." },
    { name: "Pancreas", position: [0, -0.3, 0.05] as [number, number, number], scale: [1.3, 1.0, 1.0] as [number, number, number], geometryType: "pancreas", rotation: [0, 0, 0.15] as [number, number, number], description: "O pancreas produz insulina para controlar acucar no sangue e enzimas digestivas. Mede cerca de 15 cm." },
    { name: "Intestino Delgado", position: [0, -0.6, 0.15] as [number, number, number], scale: [1.3, 1.0, 0.8] as [number, number, number], geometryType: "intestine", description: "O intestino delgado absorve nutrientes e tem cerca de 6-7 metros. Sua superficie interna tem milhoes de vilosidades." },
    { name: "Intestino Grosso", position: [0, -0.5, 0.05] as [number, number, number], scale: [1.6, 1.3, 0.6] as [number, number, number], geometryType: "intestine", description: "O intestino grosso absorve agua e forma fezes. Tem cerca de 1,5 metro e abriga trilhoes de bacterias beneficas." },
    { name: "Rim Esquerdo", position: [-0.45, -0.25, -0.12] as [number, number, number], scale: [0.8, 0.7, 0.7] as [number, number, number], geometryType: "kidney", rotation: [-Math.PI/2, 0, 0] as [number, number, number], description: "Os rins filtram o sangue, removendo toxinas e produzindo urina. Cada rim tem cerca de 1 milhao de nefrons." },
    { name: "Rim Direito", position: [0.45, -0.3, -0.12] as [number, number, number], scale: [0.8, 0.7, 0.7] as [number, number, number], geometryType: "kidney", rotation: [-Math.PI/2, 0, 0] as [number, number, number], description: "Os rins filtram cerca de 180 litros de sangue por dia, produzindo 1-2 litros de urina." },
    { name: "Bexiga", position: [0, -0.95, 0.18] as [number, number, number], scale: [1.2, 1.0, 1.0] as [number, number, number], geometryType: "bladder", description: "A bexiga armazena urina ate ser eliminada. Pode armazenar 400-600ml confortavelmente." },
    { name: "Baco", position: [-0.5, 0.1, -0.08] as [number, number, number], scale: [1.0, 0.9, 0.9] as [number, number, number], geometryType: "spleen", description: "O baco filtra o sangue, remove celulas velhas e faz parte do sistema imunologico. Armazena plaquetas e globulos brancos." },
  ]

  const currentParts = viewMode === "bones" ? bones : organs
  const boneColor = "#f5f0e6"
  const organColors: Record<string, string> = {
    "Cerebro": "#f4a6b0",
    "Olho Esquerdo": "#4a90d9",
    "Olho Direito": "#4a90d9",
    "Coracao": "#c41e3a",
    "Pulmao Esquerdo": "#e8b4b8",
    "Pulmao Direito": "#e8b4b8",
    "Figado": "#8b4513",
    "Estomago": "#d4a574",
    "Pancreas": "#e6d5a8",
    "Intestino Delgado": "#e09070",
    "Intestino Grosso": "#b8860b",
    "Rim Esquerdo": "#a52a2a",
    "Rim Direito": "#a52a2a",
    "Bexiga": "#c9a0dc",
    "Baco": "#722f37",
  }

  return (
    <group ref={groupRef} position={[0, 0.5, 0]}>
      {currentParts.map((part, index) => (
        <BodyPart
          key={`${part.name}-${index}`}
          position={part.position}
          scale={part.scale}
          color={viewMode === "bones" ? boneColor : (organColors[part.name] || "#ff6b6b")}
          name={part.name}
          description={part.description}
          onClick={onPartClick}
          geometryType={part.geometryType}
          rotation={part.rotation}
          selected={selectedPart === part.name}
        />
      ))}
    </group>
  )
}
