"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"

const ChevronLeft = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="15,18 9,12 15,6"></polyline>
  </svg>
)

const ChevronRight = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9,18 15,12 9,6"></polyline>
  </svg>
)

const slides = [
  {
    id: 1,
    title: "EXPERIMENTA EL SABOR",
    subtitle: "DE UN NUEVO CLÁSICO",
    description: "Descubre nuestro nuevo Frappuccino con sabores únicos que despiertan tus sentidos",
    image: "/caramel-frappuccino.png",
    backgroundClass: "bg-gradient-to-br from-green-900 via-green-800 to-green-700",
    textColor: "text-white",
  },
  {
    id: 2,
    title: "CHOCOLATE SUPREMO",
    subtitle: "INDULGENCIA PURA",
    description: "Sumérgete en la riqueza del chocolate con nuestra mezcla especial",
    image: "/chocolate-frappuccino.png",
    backgroundClass: "bg-gradient-to-br from-amber-500 via-orange-500 to-yellow-600",
    textColor: "text-gray-900",
  },
  {
    id: 3,
    title: "PINK DRINK ESPECIAL",
    subtitle: "REFRESCANTE Y ÚNICO",
    description: "La combinación perfecta de frutas y cremosidad en cada sorbo refrescante",
    image: "/starbucks-pink-drink.png",
    backgroundClass: "bg-gradient-to-br from-purple-500 via-pink-500 to-rose-400",
    textColor: "text-white",
  },
]

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const nextSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setTimeout(() => setIsAnimating(false), 600)
  }, [isAnimating])

  const prevSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setTimeout(() => setIsAnimating(false), 600)
  }, [isAnimating])

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return
    setIsAnimating(true)
    setCurrentSlide(index)
    setTimeout(() => setIsAnimating(false), 600)
  }

  // Autoplay functionality
  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(nextSlide, 6000)
    return () => clearInterval(interval)
  }, [nextSlide, isPaused])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prevSlide()
      if (e.key === "ArrowRight") nextSlide()
      if (e.key === " ") {
        e.preventDefault()
        setIsPaused(!isPaused)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [nextSlide, prevSlide, isPaused])

  const currentSlideData = slides[currentSlide]

  return (
    <section
      className={`relative h-[80vh] flex items-center justify-center overflow-hidden transition-all duration-700 ease-out transform ${currentSlideData.backgroundClass}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Hero slider"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-white/10 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white/15 rounded-full blur-lg"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center h-full">
          {/* Text Content */}
          <div className={`text-center lg:text-left ${currentSlideData.textColor} order-2 lg:order-1`}>
            <h1
              className={`text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black mb-2 sm:mb-3 md:mb-4 leading-[0.9] tracking-tight transition-all duration-700 px-2 sm:px-0 ${
                isAnimating ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
              }`}
              style={{
                animationDelay: "200ms",
                textShadow: currentSlide === 1 
                  ? "2px 2px 8px rgba(0,0,0,0.3), 1px 1px 4px rgba(0,0,0,0.2)" 
                  : "6px 6px 16px rgba(0,0,0,0.95), 3px 3px 8px rgba(0,0,0,0.9), 1px 1px 4px rgba(0,0,0,0.8)",
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <span className="block text-balance">{currentSlideData.title}</span>
              <span className="block text-balance italic font-light text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-3xl xl:text-4xl mt-1 sm:mt-2 opacity-90">
                {currentSlideData.subtitle}
              </span>
            </h1>

            <p
              className={`text-xs xs:text-sm sm:text-base md:text-base lg:text-base mb-3 sm:mb-4 md:mb-6 max-w-xl mx-auto lg:mx-0 leading-relaxed transition-all duration-700 delay-300 px-4 sm:px-0 ${
                isAnimating ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
              }`}
              style={{
                textShadow: currentSlide === 1 
                  ? "1px 1px 4px rgba(0,0,0,0.2)" 
                  : "4px 4px 12px rgba(0,0,0,0.95), 2px 2px 6px rgba(0,0,0,0.9), 1px 1px 3px rgba(0,0,0,0.8)",
              }}
            >
              {currentSlideData.description}
            </p>

            <Button
              size="lg"
              className={`bg-starbucks-green hover:bg-starbucks-green-dark text-white px-5 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 delay-500 ${
                isAnimating ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
              }`}
              aria-label="Explorar menú"
            >
              Explorar Menú
            </Button>
          </div>

          {/* Product Image */}
          <div className="relative order-1 lg:order-2 flex justify-center">
            <div
              className={`relative transition-all duration-700 ease-out transform-gpu ${
                isAnimating
                  ? "opacity-0 scale-90 translate-x-8 rotate-3"
                  : "opacity-100 scale-100 translate-x-0 rotate-0"
              }`}
              style={{
                perspective: "1000px",
              }}
            >
              <div className="relative group">
                <img
                  src={currentSlideData.image || "/placeholder.svg"}
                  alt={`${currentSlideData.title} - ${currentSlideData.subtitle}`}
                  className={`object-contain drop-shadow-2xl transform group-hover:scale-105 group-hover:rotate-2 transition-all duration-500 ease-out ${
                    currentSlide === 2 
                      ? "w-64 h-72 xs:w-72 xs:h-80 sm:w-[320px] sm:h-[360px] md:w-[360px] md:h-[400px] lg:w-[380px] lg:h-[420px] xl:w-[420px] xl:h-[460px]"
                      : "w-72 h-80 xs:w-80 xs:h-96 sm:w-[360px] sm:h-[400px] md:w-[400px] md:h-[450px] lg:w-[420px] lg:h-[480px] xl:w-[460px] xl:h-[520px]"
                  }`}
                  style={{
                    filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.4)) drop-shadow(0 15px 30px rgba(0,0,0,0.3))",
                    transformStyle: "preserve-3d",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          prevSlide()
        }}
        className="absolute left-4 md:left-6 lg:left-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 md:p-3 transition-all duration-200 hover:scale-110 z-20"
        aria-label="Previous slide"
        disabled={isAnimating}
      >
        <ChevronLeft />
      </button>

      <button
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          nextSlide()
        }}
        className="absolute right-4 md:right-6 lg:right-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 md:p-3 transition-all duration-200 hover:scale-110 z-20"
        aria-label="Next slide"
        disabled={isAnimating}
      >
        <ChevronRight />
      </button>
    </section>
  )
}
