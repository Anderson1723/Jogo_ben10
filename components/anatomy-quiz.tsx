"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { CheckCircle2, XCircle, Trophy, RotateCcw, Brain, Bone, Heart } from "lucide-react"

interface Question {
  question: string
  options: string[]
  correct: number
  category: "bones" | "organs"
}

const questions: Question[] = [
  {
    question: "Qual é o osso mais longo do corpo humano?",
    options: ["Úmero", "Tíbia", "Fêmur", "Rádio"],
    correct: 2,
    category: "bones"
  },
  {
    question: "Quantos ossos tem o corpo humano adulto?",
    options: ["106", "206", "306", "156"],
    correct: 1,
    category: "bones"
  },
  {
    question: "Qual órgão produz insulina?",
    options: ["Fígado", "Estômago", "Pâncreas", "Rim"],
    correct: 2,
    category: "organs"
  },
  {
    question: "Quantas costelas o ser humano possui?",
    options: ["12 pares", "10 pares", "14 pares", "8 pares"],
    correct: 0,
    category: "bones"
  },
  {
    question: "Qual é o maior órgão interno do corpo?",
    options: ["Coração", "Pulmão", "Estômago", "Fígado"],
    correct: 3,
    category: "organs"
  },
  {
    question: "Onde ficam as vértebras cervicais?",
    options: ["Parte baixa das costas", "Pescoço", "Meio das costas", "Pelve"],
    correct: 1,
    category: "bones"
  },
  {
    question: "Quantas vezes o coração bate por dia aproximadamente?",
    options: ["50.000", "100.000", "150.000", "200.000"],
    correct: 1,
    category: "organs"
  },
  {
    question: "Qual osso protege o cérebro?",
    options: ["Mandíbula", "Clavícula", "Crânio", "Costelas"],
    correct: 2,
    category: "bones"
  },
  {
    question: "Os rins fazem parte de qual sistema?",
    options: ["Digestivo", "Respiratório", "Urinário", "Circulatório"],
    correct: 2,
    category: "organs"
  },
  {
    question: "Quantos ossos tem a mão humana?",
    options: ["17", "27", "37", "47"],
    correct: 1,
    category: "bones"
  },
  {
    question: "Qual órgão é responsável pela digestão de gorduras?",
    options: ["Estômago", "Fígado", "Intestino Delgado", "Pâncreas"],
    correct: 1,
    category: "organs"
  },
  {
    question: "A pelve conecta quais partes do corpo?",
    options: ["Braços ao tronco", "Cabeça ao tronco", "Coluna às pernas", "Costelas à coluna"],
    correct: 2,
    category: "bones"
  },
]

interface AnatomyQuizProps {
  onClose: () => void
}

export function AnatomyQuiz({ onClose }: AnatomyQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([])
  const [timeLeft, setTimeLeft] = useState(15)
  const [streak, setStreak] = useState(0)

  const shuffleArray = useCallback(<T,>(array: T[]): T[] => {
    const newArray = [...array]
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
    }
    return newArray
  }, [])

  useEffect(() => {
    setShuffledQuestions(shuffleArray(questions).slice(0, 8))
  }, [shuffleArray])

  useEffect(() => {
    if (!showResult && !gameOver && shuffledQuestions.length > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleAnswer(-1)
            return 15
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [showResult, gameOver, currentQuestion, shuffledQuestions.length])

  const handleAnswer = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
    setShowResult(true)

    const isCorrect = index === shuffledQuestions[currentQuestion].correct
    if (isCorrect) {
      const bonusPoints = Math.floor(timeLeft / 3)
      setScore((prev) => prev + 10 + bonusPoints)
      setStreak((prev) => prev + 1)
    } else {
      setStreak(0)
    }

    setTimeout(() => {
      if (currentQuestion < shuffledQuestions.length - 1) {
        setCurrentQuestion((prev) => prev + 1)
        setSelectedAnswer(null)
        setShowResult(false)
        setTimeLeft(15)
      } else {
        setGameOver(true)
      }
    }, 1500)
  }

  const restartGame = () => {
    setShuffledQuestions(shuffleArray(questions).slice(0, 8))
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setGameOver(false)
    setTimeLeft(15)
    setStreak(0)
  }

  const getScoreMessage = () => {
    const percentage = (score / (shuffledQuestions.length * 15)) * 100
    if (percentage >= 80) return "Excelente! Você é um expert em anatomia!"
    if (percentage >= 60) return "Muito bom! Continue estudando!"
    if (percentage >= 40) return "Bom trabalho! Explore mais o corpo 3D!"
    return "Continue praticando! A anatomia é fascinante!"
  }

  const getCategoryIcon = (category: "bones" | "organs") => {
    return category === "bones" ? <Bone className="w-4 h-4" /> : <Heart className="w-4 h-4" />
  }

  if (shuffledQuestions.length === 0) {
    return (
      <Card className="w-full max-w-2xl mx-auto bg-card/95 backdrop-blur-sm border-primary/30">
        <CardContent className="p-8 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          <p className="mt-4 text-foreground">Carregando quiz...</p>
        </CardContent>
      </Card>
    )
  }

  if (gameOver) {
    return (
      <Card className="w-full max-w-2xl mx-auto bg-card/95 backdrop-blur-sm border-primary/30">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-4">
            <Trophy className="w-16 h-16 text-yellow-500 animate-bounce" />
          </div>
          <CardTitle className="text-3xl font-bold text-foreground">Quiz Completo!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <div className="space-y-2">
            <p className="text-5xl font-bold text-primary">{score}</p>
            <p className="text-muted-foreground">pontos</p>
          </div>
          <p className="text-lg text-foreground">{getScoreMessage()}</p>
          <div className="flex gap-4 justify-center pt-4">
            <Button onClick={restartGame} className="gap-2">
              <RotateCcw className="w-4 h-4" />
              Jogar Novamente
            </Button>
            <Button variant="outline" onClick={onClose}>
              Voltar ao Corpo 3D
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const question = shuffledQuestions[currentQuestion]

  return (
    <Card className="w-full max-w-2xl mx-auto bg-card/95 backdrop-blur-sm border-primary/30">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">
              Pergunta {currentQuestion + 1} de {shuffledQuestions.length}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-sm">
              {getCategoryIcon(question.category)}
              <span className="text-muted-foreground capitalize">
                {question.category === "bones" ? "Ossos" : "Órgãos"}
              </span>
            </div>
            <div className="text-sm font-bold text-primary">
              Pontos: {score}
            </div>
          </div>
        </div>
        <Progress value={(currentQuestion / shuffledQuestions.length) * 100} className="h-2" />
        <div className="mt-4 flex items-center justify-between">
          <CardTitle className="text-xl text-foreground">{question.question}</CardTitle>
          <div className={`text-2xl font-bold ${timeLeft <= 5 ? "text-destructive animate-pulse" : "text-primary"}`}>
            {timeLeft}s
          </div>
        </div>
        {streak >= 2 && (
          <p className="text-sm text-accent mt-1">🔥 Sequência de {streak} acertos!</p>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {question.options.map((option, index) => {
          let buttonClass = "w-full justify-start text-left h-auto py-4 px-4 text-foreground"
          if (showResult) {
            if (index === question.correct) {
              buttonClass += " bg-green-500/20 border-green-500 hover:bg-green-500/20"
            } else if (index === selectedAnswer && index !== question.correct) {
              buttonClass += " bg-red-500/20 border-red-500 hover:bg-red-500/20"
            }
          }

          return (
            <Button
              key={index}
              variant="outline"
              className={buttonClass}
              onClick={() => handleAnswer(index)}
              disabled={showResult}
            >
              <span className="flex items-center gap-3 w-full">
                <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1">{option}</span>
                {showResult && index === question.correct && (
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                )}
                {showResult && index === selectedAnswer && index !== question.correct && (
                  <XCircle className="w-5 h-5 text-red-500" />
                )}
              </span>
            </Button>
          )
        })}
        <div className="pt-4">
          <Button variant="ghost" onClick={onClose} className="text-muted-foreground">
            Sair do Quiz
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
