"use client"

import { useState } from "react"
import { X, QrCode } from "lucide-react"

const milkTypes = [
  "Leche entera",
  "Leche descremada",
  "Leche de almendras",
  "Leche de avena",
  "Leche de soja",
  "Sin leche",
]

const sizes = ["Tall (12oz)", "Grande (16oz)", "Venti (20oz)"]
const extras = [
  "Shot extra de espresso (+$0.75)",
  "Jarabe de vainilla (+$0.65)",
  "Jarabe de caramelo (+$0.65)",
  "Crema batida (+$0.50)",
  "Canela en polvo (gratis)",
  "Chocolate en polvo (gratis)",
]

export default function PurchaseModal({ product, onClose }) {
  const [step, setStep] = useState(1)
  const [orderDetails, setOrderDetails] = useState({
    withMilk: null,
    milkType: "",
    size: "",
    extras: [],
    customerName: "",
    specialInstructions: "",
  })
  const [showQR, setShowQR] = useState(false)
  const [orderCode, setOrderCode] = useState("")

  const handleMilkChoice = (choice) => {
    setOrderDetails((prev) => ({ ...prev, withMilk: choice }))
    if (choice === false) {
      setOrderDetails((prev) => ({ ...prev, milkType: "Sin leche" }))
      setStep(3) // Skip milk type selection
    } else {
      setStep(2)
    }
  }

  const handleMilkType = (type) => {
    setOrderDetails((prev) => ({ ...prev, milkType: type }))
    setStep(3)
  }

  const handleSize = (size) => {
    setOrderDetails((prev) => ({ ...prev, size }))
    setStep(4)
  }

  const handleExtras = (extra) => {
    setOrderDetails((prev) => ({
      ...prev,
      extras: prev.extras.includes(extra) ? prev.extras.filter((e) => e !== extra) : [...prev.extras, extra],
    }))
  }

  const handleFinalOrder = () => {
    if (!orderDetails.customerName.trim()) {
      alert("Por favor ingresa tu nombre")
      return
    }

    const code = Math.random().toString(36).substring(2, 10).toUpperCase()
    setOrderCode(code)
    setShowQR(true)
  }

  const calculateTotal = () => {
    let total = Number.parseFloat(product.price.replace("$", ""))
    orderDetails.extras.forEach((extra) => {
      if (extra.includes("+$")) {
        const price = Number.parseFloat(extra.match(/\+\$(\d+\.\d+)/)[1])
        total += price
      }
    })
    return total.toFixed(2)
  }

  if (showQR) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center">
          <div className="mb-6">
            <QrCode className="w-32 h-32 mx-auto text-starbucks-green mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">¡Pedido Confirmado!</h3>
            <p className="text-gray-600 mb-4">
              Código de pedido: <span className="font-mono font-bold text-starbucks-green">{orderCode}</span>
            </p>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <p className="text-yellow-800 font-semibold">📱 Muéstrale este QR al vendedor</p>
              <p className="text-yellow-700 text-sm mt-1">Tu pedido ya está adelantado y listo para retirar</p>
            </div>
          </div>

          <div className="text-left bg-gray-50 rounded-lg p-4 mb-6">
            <h4 className="font-bold text-gray-800 mb-2">Resumen del pedido:</h4>
            <p>
              <strong>{product.name}</strong> - {orderDetails.size}
            </p>
            <p>Con: {orderDetails.milkType}</p>
            {orderDetails.extras.length > 0 && <p>Extras: {orderDetails.extras.join(", ")}</p>}
            <p>Cliente: {orderDetails.customerName}</p>
            <p className="font-bold text-starbucks-green mt-2">Total: ${calculateTotal()}</p>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-starbucks-green hover:bg-starbucks-green-dark text-white py-3 rounded-full font-semibold transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-800">Personaliza tu {product.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Paso {step} de 5</span>
              <span>{Math.round((step / 5) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-starbucks-green h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 5) * 100}%` }}
              ></div>
            </div>
          </div>

          {step === 1 && (
            <div>
              <h4 className="text-lg font-semibold mb-4">¿Con leche o sin leche?</h4>
              <div className="space-y-3">
                <button
                  onClick={() => handleMilkChoice(true)}
                  className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-starbucks-green hover:bg-green-50 transition-colors text-left"
                >
                  🥛 Con leche
                </button>
                <button
                  onClick={() => handleMilkChoice(false)}
                  className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-starbucks-green hover:bg-green-50 transition-colors text-left"
                >
                  ☕ Sin leche
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h4 className="text-lg font-semibold mb-4">¿Qué tipo de leche prefieres?</h4>
              <div className="space-y-2">
                {milkTypes.slice(0, -1).map((milk) => (
                  <button
                    key={milk}
                    onClick={() => handleMilkType(milk)}
                    className="w-full p-3 border border-gray-200 rounded-lg hover:border-starbucks-green hover:bg-green-50 transition-colors text-left"
                  >
                    {milk}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h4 className="text-lg font-semibold mb-4">Elige el tamaño</h4>
              <div className="space-y-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => handleSize(size)}
                    className="w-full p-4 border-2 border-gray-200 rounded-lg hover:border-starbucks-green hover:bg-green-50 transition-colors text-left"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h4 className="text-lg font-semibold mb-4">¿Agregar algo más?</h4>
              <div className="space-y-2 mb-6">
                {extras.map((extra) => (
                  <label
                    key={extra}
                    className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={orderDetails.extras.includes(extra)}
                      onChange={() => handleExtras(extra)}
                      className="mr-3 text-starbucks-green focus:ring-starbucks-green"
                    />
                    <span className="text-sm">{extra}</span>
                  </label>
                ))}
              </div>
              <button
                onClick={() => setStep(5)}
                className="w-full bg-starbucks-green hover:bg-starbucks-green-dark text-white py-3 rounded-full font-semibold transition-colors"
              >
                Continuar
              </button>
            </div>
          )}

          {step === 5 && (
            <div>
              <h4 className="text-lg font-semibold mb-4">Información final</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tu nombre para el pedido *</label>
                  <input
                    type="text"
                    value={orderDetails.customerName}
                    onChange={(e) => setOrderDetails((prev) => ({ ...prev, customerName: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-starbucks-green focus:border-transparent"
                    placeholder="Ingresa tu nombre"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Instrucciones especiales (opcional)
                  </label>
                  <textarea
                    value={orderDetails.specialInstructions}
                    onChange={(e) => setOrderDetails((prev) => ({ ...prev, specialInstructions: e.target.value }))}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-starbucks-green focus:border-transparent"
                    rows="3"
                    placeholder="Ej: Extra caliente, menos dulce..."
                  />
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h5 className="font-semibold text-gray-800 mb-2">Resumen:</h5>
                  <p className="text-sm text-gray-600">
                    {product.name} - {orderDetails.size}
                    <br />
                    {orderDetails.milkType}
                    <br />
                    {orderDetails.extras.length > 0 && `Extras: ${orderDetails.extras.length}`}
                  </p>
                  <p className="font-bold text-starbucks-green mt-2">Total: ${calculateTotal()}</p>
                </div>

                <button
                  onClick={handleFinalOrder}
                  className="w-full bg-starbucks-green hover:bg-starbucks-green-dark text-white py-3 rounded-full font-semibold transition-colors"
                >
                  Hacer Pedido
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
