"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import PurchaseModal from "./PurchaseModal"

const featuredProducts = [
  {
    id: 1,
    name: "Caramel Frappuccino",
    description: "Deliciosa mezcla de café, caramelo y crema batida",
    price: "$4.95",
    image: "/caramel-frappuccino.png",
    category: "Bebida Fría",
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Espresso intenso con leche vaporizada y espuma cremosa",
    price: "$3.75",
    image: "/cappuccino-coffee.png",
    category: "Bebida Caliente",
  },
  {
    id: 3,
    name: "Pink Drink",
    description: "Refrescante bebida de fresa con leche de coco",
    price: "$4.25",
    image: "/starbucks-pink-drink.png",
    category: "Bebida Fría",
  },
  {
    id: 4,
    name: "Croissant de Chocolate",
    description: "Hojaldre crujiente relleno de chocolate belga",
    price: "$2.95",
    image: "/french-croissant.jpg",
    category: "Comida",
  },
  {
    id: 5,
    name: "Cookies de Chocolate",
    description: "Galletas artesanales con chips de chocolate",
    price: "$2.50",
    image: "/chocolate-chip-cookies.png",
    category: "Comida",
  },
  {
    id: 6,
    name: "Latte",
    description: "Espresso suave con leche vaporizada perfectamente",
    price: "$4.15",
    image: "/latte-coffee.png",
    category: "Bebida Caliente",
  },
  {
    id: 7,
    name: "Americano",
    description: "Espresso puro con agua caliente, intenso y aromático",
    price: "$3.25",
    image: "/americano-coffee.png",
    category: "Bebida Caliente",
  },
  {
    id: 8,
    name: "Iced Coffee",
    description: "Café frío refrescante con hielo y un toque de dulzura",
    price: "$3.95",
    image: "/iced-coffee-refreshment.png",
    category: "Bebida Fría",
  },
]

export default function FeaturedProducts() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)
  const [itemsPerView, setItemsPerView] = useState(4)

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1)
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2)
      } else {
        setItemsPerView(4)
      }
    }

    updateItemsPerView()
    window.addEventListener('resize', updateItemsPerView)
    return () => window.removeEventListener('resize', updateItemsPerView)
  }, [])

  const maxIndex = Math.max(0, featuredProducts.length - itemsPerView)

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0))
  }

  const handlePurchase = (product: any) => {
    setSelectedProduct(product)
    setShowPurchaseModal(true)
  }

  return (
    <section className="py-12 sm:py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Productos Destacados</h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Descubre nuestras bebidas y comidas más populares, preparadas con los mejores ingredientes
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out gap-4 sm:gap-6"
              style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
            >
              {featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className={`flex-none bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100 ${
                    itemsPerView === 1 ? 'w-full' : itemsPerView === 2 ? 'w-full sm:w-1/2' : 'w-full sm:w-1/2 lg:w-1/4'
                  }`}
                >
                  <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-br from-gray-50 to-gray-100">
                    <div className="h-56 flex items-center justify-center p-4">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-contain drop-shadow-lg hover:scale-105 transition-transform duration-300"
                        style={{
                          filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.1)) drop-shadow(0 5px 10px rgba(0,0,0,0.05))",
                        }}
                      />
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-starbucks-green text-white px-3 py-1 rounded-full text-sm font-medium">
                        {product.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">{product.description}</p>

                    <div className="flex items-center justify-between">
                      <span className="text-xl sm:text-2xl font-bold text-starbucks-green">{product.price}</span>
                      <button
                        onClick={() => handlePurchase(product)}
                        className="bg-starbucks-green hover:bg-starbucks-green-dark text-white px-4 sm:px-6 py-2 rounded-full font-semibold transition-colors duration-300 text-sm sm:text-base cursor-pointer"
                      >
                        Comprar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            disabled={currentIndex === 0}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer z-10"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          <button
            onClick={nextSlide}
            disabled={currentIndex >= maxIndex}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer z-10"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <a
            href="/menu"
            className="inline-flex items-center bg-starbucks-green hover:bg-starbucks-green-dark text-white px-6 sm:px-8 py-3 rounded-full font-semibold transition-colors duration-300 text-base sm:text-lg"
          >
            Ver más productos
            <ChevronRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
          </a>
        </div>
      </div>

      {showPurchaseModal && selectedProduct && (
        <PurchaseModal
          product={selectedProduct}
          onClose={() => {
            setShowPurchaseModal(false)
            setSelectedProduct(null)
          }}
        />
      )}
    </section>
  )
}
