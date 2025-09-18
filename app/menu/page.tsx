"use client"

import { useState } from "react"
import Header from "@/components/Header"
import { ChevronLeft } from "lucide-react"

const menuItems = {
  "Bebidas Frías": [
    {
      id: 1,
      name: "Caramel Frappuccino",
      description: "Deliciosa mezcla de café, caramelo y crema batida",
      price: "$4.95",
      image: "/caramel-frappuccino.png",
    },
    {
      id: 2,
      name: "Pink Drink",
      description: "Refrescante bebida de fresa con leche de coco",
      price: "$4.25",
      image: "/starbucks-pink-drink.png",
    },
    {
      id: 3,
      name: "Iced Coffee",
      description: "Café frío refrescante con hielo y un toque de dulzura",
      price: "$3.95",
      image: "/iced-coffee-refreshment.png",
    },
    {
      id: 4,
      name: "Cold Brew",
      description: "Café de extracción en frío, suave y aromático",
      price: "$4.45",
      image: "/cold-brew-coffee.png",
    },
  ],
  "Bebidas Calientes": [
    {
      id: 5,
      name: "Cappuccino",
      description: "Espresso intenso con leche vaporizada y espuma cremosa",
      price: "$3.75",
      image: "/cappuccino-coffee.png",
    },
    {
      id: 6,
      name: "Latte",
      description: "Espresso suave con leche vaporizada perfectamente",
      price: "$4.15",
      image: "/latte-coffee.png",
    },
    {
      id: 7,
      name: "Americano",
      description: "Espresso puro con agua caliente, intenso y aromático",
      price: "$3.25",
      image: "/americano-coffee.png",
    },
  ],
  Comida: [
    {
      id: 8,
      name: "Croissant de Chocolate",
      description: "Hojaldre crujiente relleno de chocolate belga",
      price: "$2.95",
      image: "/french-croissant.jpg",
    },
    {
      id: 9,
      name: "Cookies de Chocolate",
      description: "Galletas artesanales con chips de chocolate",
      price: "$2.50",
      image: "/chocolate-chip-cookies.png",
    },
    {
      id: 10,
      name: "Medialuna",
      description: "Clásica medialuna argentina, crujiente y mantecosa",
      price: "$1.95",
      image: "/croissant-medialuna.jpg",
    },
  ],
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("Bebidas Frías")

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      <div className="pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Back button and header */}
          <div className="mb-8">
            <a
              href="/"
              className="inline-flex items-center text-starbucks-green hover:text-starbucks-green-dark font-semibold mb-4"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Volver al inicio
            </a>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Nuestro Menú</h1>
            <p className="text-gray-600 text-lg max-w-2xl">
              Explora toda nuestra selección de bebidas y comidas, preparadas con ingredientes de la más alta calidad
            </p>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 sm:gap-4 mb-8">
            {Object.keys(menuItems).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-semibold transition-colors text-sm sm:text-base cursor-pointer ${
                  activeCategory === category
                    ? "bg-starbucks-green text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Menu items grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {menuItems[activeCategory as keyof typeof menuItems].map((item: any) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100"
              >
                <div className="relative overflow-hidden rounded-t-2xl bg-gradient-to-br from-gray-50 to-gray-100">
                  <div className="h-48 flex items-center justify-center p-4">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-contain drop-shadow-lg hover:scale-105 transition-transform duration-300"
                      style={{
                        filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.1)) drop-shadow(0 5px 10px rgba(0,0,0,0.05))",
                      }}
                    />
                  </div>
                </div>

                <div className="p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{item.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{item.description}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-xl sm:text-2xl font-bold text-starbucks-green">{item.price}</span>
                    <button className="bg-starbucks-green hover:bg-starbucks-green-dark text-white px-4 sm:px-6 py-2 rounded-full font-semibold transition-colors duration-300 text-sm sm:text-base cursor-pointer">
                      Comprar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
