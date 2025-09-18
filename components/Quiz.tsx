"use client"

import { useState } from "react"

interface QuizQuestion {
  id: number
  question: string
  options: {
    id: string
    label: string
    icon: string
    value: string
  }[]
}

interface DrinkResult {
  name: string
  description: string
  image: string
  ingredients: string[]
}

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "¿Prefieres tu bebida fría o caliente?",
    options: [
      { id: "cold", label: "Fría", icon: "🧊", value: "cold" },
      { id: "hot", label: "Caliente", icon: "☕", value: "hot" },
    ],
  },
  {
    id: 2,
    question: "¿Te gusta más dulce o amargo?",
    options: [
      { id: "sweet", label: "Dulce", icon: "🍯", value: "sweet" },
      { id: "bitter", label: "Amargo", icon: "☕", value: "bitter" },
    ],
  },
  {
    id: 3,
    question: "¿Con leche o sola?",
    options: [
      { id: "milk", label: "Con leche", icon: "🥛", value: "milk" },
      { id: "black", label: "Sola", icon: "☕", value: "black" },
    ],
  },
]

const drinkResults: Record<string, DrinkResult> = {
  "cold-sweet-milk": {
    name: "Caramel Frappuccino",
    description: "Una deliciosa mezcla de café, leche y caramelo con crema batida.",
    image: "/caramel-frappuccino.png",
    ingredients: ["Café espresso", "Leche", "Jarabe de caramelo", "Crema batida", "Hielo"],
  },
  "cold-sweet-black": {
    name: "Iced Coffee",
    description: "Café frío endulzado, perfecto para días calurosos.",
    image: "/iced-coffee-refreshment.png",
    ingredients: ["Café frío", "Jarabe de vainilla", "Hielo"],
  },
  "cold-bitter-milk": {
    name: "Cold Brew Latte",
    description: "Café frío de extracción lenta con leche cremosa.",
    image: "/cold-brew-coffee.png",
    ingredients: ["Cold brew", "Leche fría", "Hielo"],
  },
  "cold-bitter-black": {
    name: "Cold Brew",
    description: "Café frío puro de extracción lenta, intenso y refrescante.",
    image: "/cold-brew-coffee.png",
    ingredients: ["Cold brew", "Hielo"],
  },
  "hot-sweet-milk": {
    name: "Caramel Latte",
    description: "Espresso suave con leche vaporizada y jarabe de caramelo.",
    image: "/latte-coffee.png",
    ingredients: ["Espresso", "Leche vaporizada", "Jarabe de caramelo"],
  },
  "hot-sweet-black": {
    name: "Vanilla Americano",
    description: "Espresso con agua caliente y un toque de vainilla.",
    image: "/americano-coffee.png",
    ingredients: ["Espresso", "Agua caliente", "Jarabe de vainilla"],
  },
  "hot-bitter-milk": {
    name: "Cappuccino",
    description: "Espresso intenso con leche vaporizada y espuma cremosa.",
    image: "/cappuccino-coffee.png",
    ingredients: ["Espresso", "Leche vaporizada", "Espuma de leche"],
  },
  "hot-bitter-black": {
    name: "Americano",
    description: "Espresso puro con agua caliente, intenso y aromático.",
    image: "/americano-coffee.png",
    ingredients: ["Espresso", "Agua caliente"],
  },
}

export default function Quiz() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [showResult, setShowResult] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleAnswer = (value: string) => {
    setIsAnimating(true)

    setTimeout(() => {
      const newAnswers = [...answers, value]
      setAnswers(newAnswers)

      if (currentStep < questions.length - 1) {
        setCurrentStep(currentStep + 1)
      } else {
        setShowResult(true)
      }
      setIsAnimating(false)
    }, 300)
  }

  const resetQuiz = () => {
    setCurrentStep(0)
    setAnswers([])
    setShowResult(false)
    setIsAnimating(false)
  }

  const getResult = (): DrinkResult => {
    const key = answers.join("-")
    return drinkResults[key] || drinkResults["hot-sweet-milk"]
  }

  const progress = ((currentStep + 1) / questions.length) * 100

  if (showResult) {
    const result = getResult()
    return (
      <section className="py-16 px-4 bg-gradient-to-br from-green-50 to-green-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-starbucks-green mb-4">¡Tu bebida ideal es!</h2>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center animate-fade-in">
            <div className="mb-8">
              <img
                src={result.image || "/placeholder.svg"}
                alt={result.name}
                className="w-48 h-48 md:w-64 md:h-64 mx-auto object-contain mb-6"
              />
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">{result.name}</h3>
              <p className="text-gray-600 text-lg mb-6 max-w-2xl mx-auto">{result.description}</p>

              <div className="mb-8">
                <h4 className="font-semibold text-gray-800 mb-3">Ingredientes:</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {result.ingredients.map((ingredient, index) => (
                    <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-starbucks-green hover:bg-starbucks-green-dark text-white px-8 py-3 rounded-full font-semibold transition-colors">
                Ver en menú
              </button>
              <button
                onClick={resetQuiz}
                className="border-2 border-starbucks-green text-starbucks-green hover:bg-starbucks-green hover:text-white px-8 py-3 rounded-full font-semibold transition-colors"
              >
                Hacer quiz de nuevo
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-green-50 to-green-100">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-starbucks-green mb-4">Descubre tu bebida ideal</h2>
          <p className="text-gray-600 text-lg">
            Responde 3 preguntas simples y te recomendaremos la bebida perfecta para ti
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600">
              Pregunta {currentStep + 1} de {questions.length}
            </span>
            <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-starbucks-green h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div
          className={`bg-white rounded-2xl shadow-xl p-8 md:p-12 transition-all duration-300 ${isAnimating ? "opacity-50 scale-95" : "opacity-100 scale-100"}`}
        >
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 text-center">
            {questions[currentStep].question}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {questions[currentStep].options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleAnswer(option.value)}
                className="group bg-gray-50 hover:bg-starbucks-green hover:text-white border-2 border-gray-200 hover:border-starbucks-green rounded-xl p-6 transition-all duration-300 transform hover:scale-105"
                disabled={isAnimating}
              >
                <div className="text-4xl mb-4">{option.icon}</div>
                <div className="font-semibold text-lg">{option.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
