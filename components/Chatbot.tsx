"use client"

import { useState } from "react"

interface Message {
  id: number
  text: string
  isBot: boolean
  type?: "text" | "card" | "quickReplies"
  cards?: Array<{
    title: string
    description: string
    image: string
    cta: string
    action?: string
  }>
  quickReplies?: string[]
}

interface DrinkModalProps {
  isOpen: boolean
  onClose: () => void
  drink: {
    title: string
    description: string
    image: string
    ingredients: string[]
    calories: string
    price: string
  }
}

function DrinkModal({ isOpen, onClose, drink }: DrinkModalProps) {
  const [purchaseCode] = useState(() => `STAR${Math.random().toString(36).substr(2, 6).toUpperCase()}`)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <img
            src={drink.image || "/placeholder.svg"}
            alt={drink.title}
            className="w-full h-48 object-cover rounded-t-2xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/20 text-white p-2 rounded-full hover:bg-black/40 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{drink.title}</h2>
          <p className="text-gray-600 mb-4">{drink.description}</p>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Ingredientes:</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                {drink.ingredients.map((ingredient, index) => (
                  <li key={index}>• {ingredient}</li>
                ))}
              </ul>
            </div>

            <div className="flex justify-between items-center py-2 border-t">
              <span className="text-sm text-gray-600">Calorías: {drink.calories}</span>
              <span className="text-lg font-bold text-starbucks-green">{drink.price}</span>
            </div>

            <div className="bg-starbucks-green/10 p-4 rounded-xl">
              <h3 className="font-semibold text-starbucks-green mb-2">Tu código de compra:</h3>
              <div className="bg-white p-3 rounded-lg border-2 border-dashed border-starbucks-green">
                <code className="text-lg font-mono font-bold text-starbucks-green">{purchaseCode}</code>
              </div>
              <p className="text-xs text-gray-600 mt-2">Presenta este código en cualquier sucursal</p>
            </div>

            <button
              onClick={onClose}
              className="w-full bg-starbucks-green text-white py-3 rounded-xl font-semibold hover:bg-starbucks-green-dark transition-colors"
            >
              ¡Perfecto, lo quiero!
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

interface PromoModalProps {
  isOpen: boolean
  onClose: () => void
}

function PromoModal({ isOpen, onClose }: PromoModalProps) {
  const [promoCode] = useState(() => `2X1${Math.random().toString(36).substr(2, 4).toUpperCase()}`)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full">
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-starbucks-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-starbucks-green" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">¡2x1 en Frappuccinos!</h2>
            <p className="text-gray-600">Válido hasta fin de mes</p>
          </div>

          <div className="bg-starbucks-green/10 p-4 rounded-xl mb-4">
            <h3 className="font-semibold text-starbucks-green mb-2">Tu código promocional:</h3>
            <div className="bg-white p-3 rounded-lg border-2 border-dashed border-starbucks-green">
              <code className="text-lg font-mono font-bold text-starbucks-green">{promoCode}</code>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="font-semibold text-gray-900 mb-2">Sucursales abiertas ahora:</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Starbucks Palermo</span>
                <span className="text-green-600">Abierto hasta 22:00</span>
              </div>
              <div className="flex justify-between">
                <span>Starbucks Recoleta</span>
                <span className="text-green-600">Abierto hasta 23:00</span>
              </div>
              <div className="flex justify-between">
                <span>Starbucks Puerto Madero</span>
                <span className="text-green-600">24 horas</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-starbucks-green/50"
            >
              Cerrar
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-starbucks-green text-white py-3 rounded-xl font-semibold hover:bg-starbucks-green-dark transition-colors focus:outline-none focus:ring-2 focus:ring-starbucks-green/50"
            >
              ¡Usar ahora!
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const DRINKS_SUGGESTIONS = [
  {
    title: "Caramel Frappuccino",
    description: "Perfecto para días calurosos con su mezcla cremosa y caramelo",
    image: "/caramel-frappuccino.png",
    cta: "Ver más",
    action: "view_drink",
  },
  {
    title: "Chocolate Frappuccino",
    description: "Rico sabor a chocolate con crema batida",
    image: "/chocolate-frappuccino.png",
    cta: "Ver más",
    action: "view_drink",
  },
]

const HOT_DRINKS = [
  {
    title: "Caffè Americano",
    description: "Espresso shots con agua caliente",
    image: "/americano-coffee.png",
    cta: "Ver más",
    action: "view_drink",
  },
  {
    title: "Cappuccino",
    description: "Espresso con leche vaporizada y espuma",
    image: "/cappuccino-coffee.png",
    cta: "Ver más",
    action: "view_drink",
  },
  {
    title: "Latte",
    description: "Espresso con leche vaporizada suave",
    image: "/latte-coffee.png",
    cta: "Ver más",
    action: "view_drink",
  },
]

const COLD_DRINKS = [
  {
    title: "Iced Coffee",
    description: "Café frío refrescante",
    image: "/iced-coffee-refreshment.png",
    cta: "Ver más",
    action: "view_drink",
  },
  {
    title: "Cold Brew",
    description: "Café de extracción en frío",
    image: "/cold-brew-coffee.png",
    cta: "Ver más",
    action: "view_drink",
  },
  ...DRINKS_SUGGESTIONS,
]

const FOOD_ITEMS = [
  {
    title: "Medialunas",
    description: "Clásicas medialunas argentinas",
    image: "/croissant-medialuna.jpg",
    cta: "Ver más",
    action: "view_food",
  },
  {
    title: "Croissant",
    description: "Croissant francés tradicional",
    image: "/french-croissant.jpg",
    cta: "Ver más",
    action: "view_food",
  },
  {
    title: "Cookies",
    description: "Galletas recién horneadas",
    image: "/chocolate-chip-cookies.png",
    cta: "Ver más",
    action: "view_food",
  },
]

const SHOP_ITEMS = [
  {
    title: "Vaso Térmico Starbucks",
    description: "Vaso reutilizable de 16oz",
    image: "/starbucks-tumbler.jpg",
    cta: "Comprar - $25.99",
    action: "buy_item",
  },
  {
    title: "Taza Cerámica",
    description: "Taza clásica de cerámica",
    image: "/starbucks-ceramic-mug.jpg",
    cta: "Comprar - $18.99",
    action: "buy_item",
  },
  {
    title: "Llavero Starbucks",
    description: "Llavero con logo oficial",
    image: "/starbucks-keychain.jpg",
    cta: "Comprar - $8.99",
    action: "buy_item",
  },
]

const PROMOTIONS = [
  {
    title: "2x1 en Frappuccinos",
    description: "Válido hasta fin de mes en todas las sucursales",
    image: "/starbucks-pink-drink.png",
    cta: "Usar promoción",
    action: "use_promo",
  },
  {
    title: "20% OFF en Merchandise",
    description: "Descuento en toda la colección de vasos y tazas",
    image: "/starbucks-merchandise.jpg",
    cta: "Usar promoción",
    action: "use_promo",
  },
]

const DRINK_DETAILS = {
  "Caramel Frappuccino": {
    title: "Caramel Frappuccino",
    description:
      "Una deliciosa mezcla de café, leche, hielo y jarabe de caramelo, coronada con crema batida y más caramelo.",
    image: "/caramel-frappuccino.png",
    ingredients: [
      "Café Frappuccino® Roast",
      "Leche entera",
      "Jarabe de caramelo",
      "Crema batida",
      "Salsa de caramelo",
      "Hielo",
    ],
    calories: "370 cal",
    price: "$4.95",
  },
  "Chocolate Frappuccino": {
    title: "Chocolate Frappuccino",
    description: "Rico y cremoso frappuccino de chocolate con crema batida y salsa de chocolate.",
    image: "/chocolate-frappuccino.png",
    ingredients: [
      "Café Frappuccino® Roast",
      "Leche entera",
      "Jarabe de chocolate",
      "Crema batida",
      "Salsa de chocolate",
      "Hielo",
    ],
    calories: "340 cal",
    price: "$4.75",
  },
  "Caffè Americano": {
    title: "Caffè Americano",
    description: "Espresso shots con agua caliente",
    image: "/americano-coffee.png",
    ingredients: ["Espresso shots", "Agua caliente"],
    calories: "5 cal",
    price: "$3.50",
  },
  Cappuccino: {
    title: "Cappuccino",
    description: "Espresso con leche vaporizada y espuma",
    image: "/cappuccino-coffee.png",
    ingredients: ["Espresso", "Leche vaporizada", "Espuma"],
    calories: "10 cal",
    price: "$4.00",
  },
  Latte: {
    title: "Latte",
    description: "Espresso con leche vaporizada suave",
    image: "/latte-coffee.png",
    ingredients: ["Espresso", "Leche vaporizada suave"],
    calories: "15 cal",
    price: "$4.50",
  },
  "Iced Coffee": {
    title: "Iced Coffee",
    description: "Café frío refrescante",
    image: "/iced-coffee-refreshment.png",
    ingredients: ["Café", "Hielo"],
    calories: "7 cal",
    price: "$3.75",
  },
  "Cold Brew": {
    title: "Cold Brew",
    description: "Café de extracción en frío",
    image: "/cold-brew-coffee.png",
    ingredients: ["Café", "Agua fría"],
    calories: "3 cal",
    price: "$3.25",
  },
}

const STORES = [
  "Starbucks Palermo - Av. Santa Fe 3253",
  "Starbucks Recoleta - Av. Callao 1234",
  "Starbucks Belgrano - Av. Cabildo 2156",
  "Starbucks Puerto Madero - Alicia Moreau de Justo 740",
]

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [showDrinkModal, setShowDrinkModal] = useState(false)
  const [showPromoModal, setShowPromoModal] = useState(false)
  const [selectedDrink, setSelectedDrink] = useState<any>(null)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "¡Hola! Soy tu asistente virtual de Starbucks ☕ ¿En qué puedo ayudarte hoy?",
      isBot: true,
      type: "quickReplies",
      quickReplies: ["Ver menú", "Ver promociones", "Sucursales cercanas", "Bebida del día", "Shop"],
    },
  ])

  const addMessage = (
    text: string,
    isBot = false,
    type: "text" | "card" | "quickReplies" = "text",
    cards?: any[],
    quickReplies?: string[],
  ) => {
    const newMessage: Message = {
      id: Date.now(),
      text,
      isBot,
      type,
      cards,
      quickReplies,
    }
    setMessages((prev) => [...prev, newMessage])
  }

  const handleCardAction = (action: string, title: string) => {
    if (action === "view_drink") {
      const drinkDetail = DRINK_DETAILS[title as keyof typeof DRINK_DETAILS]
      if (drinkDetail) {
        setSelectedDrink(drinkDetail)
        setShowDrinkModal(true)
      }
    } else if (action === "use_promo") {
      setShowPromoModal(true)
    }
  }

  const handleQuickReply = (reply: string) => {
    addMessage(reply, false)

    setTimeout(() => {
      switch (reply) {
        case "Ver menú":
          addMessage("¿Qué te gustaría ver de nuestro menú?", true, "quickReplies", undefined, [
            "Bebidas calientes",
            "Bebidas frías",
            "Comida",
            "Volver al menú principal",
          ])
          break
        case "Bebidas calientes":
          addMessage("Nuestras bebidas calientes más populares:", true, "card", HOT_DRINKS)
          setTimeout(() => {
            addMessage("", true, "quickReplies", undefined, ["Volver al menú principal"])
          }, 500)
          break
        case "Bebidas frías":
          addMessage("Perfectas para refrescarte:", true, "card", COLD_DRINKS)
          setTimeout(() => {
            addMessage("", true, "quickReplies", undefined, ["Volver al menú principal"])
          }, 500)
          break
        case "Comida":
          addMessage("Acompaña tu café con algo delicioso:", true, "card", FOOD_ITEMS)
          setTimeout(() => {
            addMessage("", true, "quickReplies", undefined, ["Volver al menú principal"])
          }, 500)
          break
        case "Shop":
          addMessage("Descubre nuestra colección exclusiva:", true, "card", SHOP_ITEMS)
          setTimeout(() => {
            addMessage("", true, "quickReplies", undefined, ["Volver al menú principal"])
          }, 500)
          break
        case "Quiero algo frío":
          addMessage(
            "¡Perfecto para el clima! Te recomiendo estas bebidas refrescantes:",
            true,
            "card",
            DRINKS_SUGGESTIONS,
          )
          setTimeout(() => {
            addMessage("", true, "quickReplies", undefined, ["Volver al menú principal"])
          }, 500)
          break
        case "Ver promociones":
          addMessage("¡Tenemos ofertas increíbles para ti!", true, "card", PROMOTIONS)
          setTimeout(() => {
            addMessage("", true, "quickReplies", undefined, ["Volver al menú principal"])
          }, 500)
          break
        case "Sucursales cercanas":
          addMessage(
            `📍 **Sucursales cercanas:**\n\n🏪 **Starbucks Palermo**\nAv. Santa Fe 3253\n⏰ Lun-Dom: 7:00-22:00\n📍 Ubicación: Centro comercial\n\n🏪 **Starbucks Recoleta**\nAv. Callao 1234\n⏰ Lun-Dom: 6:30-23:00\n📍 Ubicación: Zona turística\n\n🏪 **Starbucks Puerto Madero**\nAlicia Moreau de Justo 740\n⏰ 24 horas\n📍 Ubicación: Distrito financiero\n\n🗺️ **Mapa de ubicaciones:**\n📍 Palermo (Norte)\n📍 Recoleta (Centro)\n📍 Puerto Madero (Este)`,
            true,
          )
          setTimeout(() => {
            addMessage("", true, "quickReplies", undefined, ["Volver al menú principal"])
          }, 500)
          break
        case "Bebida del día":
          addMessage(
            "Hoy te recomiendo nuestro Caramel Frappuccino, ¡perfecto para cualquier momento del día!",
            true,
            "card",
            [DRINKS_SUGGESTIONS[0]],
          )
          setTimeout(() => {
            addMessage("", true, "quickReplies", undefined, ["Volver al menú principal"])
          }, 500)
          break
        case "Volver al menú principal":
          addMessage("¿En qué más puedo ayudarte?", true, "quickReplies", undefined, [
            "Ver menú",
            "Ver promociones",
            "Sucursales cercanas",
            "Bebida del día",
            "Shop",
          ])
          break
        default:
          addMessage("¿En qué más puedo ayudarte?", true, "quickReplies", undefined, [
            "Ver menú",
            "Ver promociones",
            "Sucursales cercanas",
            "Bebida del día",
            "Shop",
          ])
      }
    }, 1000)
  }

  const toggleChat = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 w-16 h-16 bg-starbucks-green hover:bg-starbucks-green-dark rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 z-[200] focus:outline-none focus:ring-4 focus:ring-starbucks-green/50 cursor-pointer"
        aria-label="Abrir asistente virtual"
        role="button"
        style={{
          animation: "bounce 2s infinite",
        }}
      >
        {isOpen ? (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-[250] flex items-end justify-end p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md h-[600px] flex flex-col">
            <div className="bg-starbucks-green text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold">Asistente Starbucks</h3>
                <p className="text-xs opacity-90">En línea</p>
              </div>
            </div>
            <button
              onClick={toggleChat}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Cerrar chat"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}>
                <div
                  className={`max-w-[80%] ${message.isBot ? "bg-white border" : "bg-starbucks-green text-white"} rounded-2xl p-3 shadow-sm`}
                >
                  <p className="text-sm whitespace-pre-line">{message.text}</p>

                  {message.type === "card" && message.cards && (
                    <div className="mt-3 space-y-3">
                      {message.cards.map((card, index) => (
                        <div key={index} className="bg-gray-50 rounded-xl p-3 border">
                          <div className="flex gap-3">
                            <img
                              src={card.image || "/placeholder.svg"}
                              alt={card.title}
                              className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-gray-900 text-sm">{card.title}</h4>
                              <p className="text-xs text-gray-600 mt-1 line-clamp-2">{card.description}</p>
                              <button
                                onClick={() => handleCardAction(card.action || "default", card.title)}
                                className="mt-2 bg-starbucks-green text-white px-3 py-1 rounded-full text-xs hover:bg-starbucks-green-dark transition-colors"
                              >
                                {card.cta}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {message.type === "quickReplies" && message.quickReplies && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.quickReplies.map((reply, index) => (
                        <button
                          key={index}
                          onClick={() => handleQuickReply(reply)}
                          className="bg-starbucks-green/10 text-starbucks-green px-3 py-1 rounded-full text-xs hover:bg-starbucks-green hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-starbucks-green/50"
                          role="button"
                          tabIndex={0}
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t bg-white rounded-b-2xl">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Escribe tu mensaje..."
                className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-starbucks-green/50 focus:border-starbucks-green"
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    const input = e.target as HTMLInputElement
                    if (input.value.trim()) {
                      addMessage(input.value, false)
                      input.value = ""
                      setTimeout(() => {
                        addMessage(
                          "Gracias por tu mensaje. ¿En qué más puedo ayudarte?",
                          true,
                          "quickReplies",
                          undefined,
                          ["Ver menú", "Ver promociones", "Sucursales cercanas", "Bebida del día", "Shop"],
                        )
                      }, 1000)
                    }
                  }
                }}
              />
              <button
                className="bg-starbucks-green text-white p-2 rounded-full hover:bg-starbucks-green-dark transition-colors focus:outline-none focus:ring-2 focus:ring-starbucks-green/50 cursor-pointer"
                aria-label="Enviar mensaje"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
          </div>
          </div>
        </div>
      )}

      {selectedDrink && (
        <DrinkModal
          isOpen={showDrinkModal}
          onClose={() => {
            setShowDrinkModal(false)
            setSelectedDrink(null)
          }}
          drink={selectedDrink}
        />
      )}

      <PromoModal isOpen={showPromoModal} onClose={() => setShowPromoModal(false)} />

    </>
  )
}
