"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useCart } from "@/components/cart-context"
import { ChevronRight, CreditCard, CheckCircle } from "lucide-react"
import { CartButton } from "@/components/cart-button"

export default function Checkout() {
  const router = useRouter()
  const { cart, total, clearCart } = useCart()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  })
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderId, setOrderId] = useState<string>("")
  const [processing, setProcessing] = useState(false)

  if (cart.length === 0 && !orderPlaced) {
    return (
      <main className="min-h-screen bg-background">
        <nav className="border-b border-border bg-background sticky top-0 z-50">
          <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-red-500">
              TechStore
            </Link>
            <div className="flex gap-8 items-center">
              <Link href="/" className="text-foreground hover:text-red-500 transition">
                INÍCIO
              </Link>
              <Link href="/shop" className="text-foreground hover:text-red-500 transition">
                LOJA
              </Link>
              <CartButton />
            </div>
          </div>
        </nav>
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg mb-6">Seu carrinho está vazio</p>
          <Link
            href="/shop"
            className="inline-block bg-red-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-red-600 transition"
          >
            Continuar Comprando
          </Link>
        </div>
      </main>
    )
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePlaceOrder = async () => {
    setProcessing(true)

    // Simula processamento de pagamento (2 segundos)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const generatedOrderId = `PED-${Date.now()}`
    setOrderId(generatedOrderId)
    setOrderPlaced(true)
    setProcessing(false)
    clearCart()
  }

  if (orderPlaced) {
    return (
      <main className="min-h-screen bg-background">
        <nav className="border-b border-border bg-background sticky top-0 z-50">
          <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-red-500">
              TechStore
            </Link>
            <div className="flex gap-8 items-center">
              <Link href="/" className="text-foreground hover:text-red-500 transition">
                INÍCIO
              </Link>
              <Link href="/shop" className="text-foreground hover:text-red-500 transition">
                LOJA
              </Link>
              <CartButton />
            </div>
          </div>
        </nav>

        <div className="mx-auto max-w-2xl px-4 py-16">
          <div className="border-2 border-green-500 rounded-lg bg-card p-8 text-center">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-foreground mb-4">Pagamento Aprovado!</h1>
            <p className="text-muted-foreground mb-2">Obrigado pela sua compra</p>
            <p className="text-muted-foreground mb-6">
              ID do Pedido: <span className="text-red-500 font-bold">{orderId}</span>
            </p>

            <div className="bg-muted rounded-lg p-6 mb-6 text-left">
              <h2 className="text-xl font-bold text-foreground mb-4">Resumo do Pedido</h2>
              <div className="space-y-2 mb-4">
                <p className="text-muted-foreground">
                  Cliente:{" "}
                  <span className="text-foreground">
                    {formData.firstName} {formData.lastName}
                  </span>
                </p>
                <p className="text-muted-foreground">
                  Email: <span className="text-foreground">{formData.email}</span>
                </p>
                <p className="text-muted-foreground">
                  Valor Total: <span className="text-green-500 font-bold">R$ {total.toFixed(2)}</span>
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-muted-foreground text-sm">
                  Uma confirmação do pedido foi enviada para seu email. Você pode rastrear seu pedido usando o ID acima.
                </p>
              </div>
            </div>

            <Link
              href="/shop"
              className="inline-block bg-red-500 text-white font-semibold px-8 py-3 rounded-lg hover:bg-red-600 transition"
            >
              Continuar Comprando
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-500">
            TechStore
          </Link>
          <div className="flex gap-8 items-center">
            <Link href="/" className="text-foreground hover:text-red-500 transition">
              INÍCIO
            </Link>
            <Link href="/shop" className="text-foreground hover:text-red-500 transition">
              LOJA
            </Link>
            <CartButton />
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-8">Finalizar Compra</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step Indicator */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`flex-1 h-1 ${step >= 1 ? "bg-red-500" : "bg-muted"}`}></div>
              <span className={`font-bold ${step >= 1 ? "text-red-500" : "text-muted-foreground"}`}>1</span>
              <div className={`flex-1 h-1 ${step >= 2 ? "bg-red-500" : "bg-muted"}`}></div>
              <span className={`font-bold ${step >= 2 ? "text-red-500" : "text-muted-foreground"}`}>2</span>
              <div className={`flex-1 h-1 ${step >= 3 ? "bg-red-500" : "bg-muted"}`}></div>
              <span className={`font-bold ${step >= 3 ? "text-red-500" : "text-muted-foreground"}`}>3</span>
            </div>

            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <div className="border-2 border-red-500 rounded-lg bg-card p-6 space-y-4">
                <h2 className="text-2xl font-bold text-foreground mb-6">Informações de Entrega</h2>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Nome"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                  />
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Sobrenome"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                  />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Telefone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Endereço"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="w-full bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                />
                <div className="grid grid-cols-3 gap-4">
                  <input
                    type="text"
                    name="city"
                    placeholder="Cidade"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                  />
                  <input
                    type="text"
                    name="state"
                    placeholder="Estado"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                  />
                  <input
                    type="text"
                    name="zipCode"
                    placeholder="CEP"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    className="bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Payment Information */}
            {step === 2 && (
              <div className="border-2 border-red-500 rounded-lg bg-card p-6 space-y-4">
                <h2 className="text-2xl font-bold text-foreground mb-6">Informações de Pagamento</h2>
                <input
                  type="text"
                  name="cardName"
                  placeholder="Nome no Cartão"
                  value={formData.cardName}
                  onChange={handleInputChange}
                  className="w-full bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                />
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Número do Cartão (16 dígitos)"
                  value={formData.cardNumber}
                  onChange={handleInputChange}
                  maxLength={16}
                  className="w-full bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="expiry"
                    placeholder="MM/AA"
                    value={formData.expiry}
                    onChange={handleInputChange}
                    maxLength={5}
                    className="bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                  />
                  <input
                    type="text"
                    name="cvv"
                    placeholder="CVV"
                    value={formData.cvv}
                    onChange={handleInputChange}
                    maxLength={3}
                    className="bg-muted border-2 border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:border-red-500 outline-none transition"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Review & Payment */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="border-2 border-red-500 rounded-lg bg-card p-6 space-y-4">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Revisar Pedido</h2>
                  <div className="space-y-4">
                    <div className="bg-muted rounded-lg p-4">
                      <h3 className="text-foreground font-bold mb-2">Entregar Para:</h3>
                      <p className="text-muted-foreground">
                        {formData.firstName} {formData.lastName}
                      </p>
                      <p className="text-muted-foreground">{formData.address}</p>
                      <p className="text-muted-foreground">
                        {formData.city}, {formData.state} {formData.zipCode}
                      </p>
                    </div>
                    <div className="bg-muted rounded-lg p-4">
                      <h3 className="text-foreground font-bold mb-2">Contato:</h3>
                      <p className="text-muted-foreground">Email: {formData.email}</p>
                      <p className="text-muted-foreground">Telefone: {formData.phone}</p>
                    </div>
                    <div className="bg-muted rounded-lg p-4">
                      <h3 className="text-foreground font-bold mb-2">Pagamento:</h3>
                      <p className="text-muted-foreground">Cartão: •••• •••• •••• {formData.cardNumber.slice(-4)}</p>
                      <p className="text-muted-foreground">Nome: {formData.cardName}</p>
                    </div>
                  </div>
                </div>

                <div className="border-2 border-green-500 rounded-lg bg-card p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <CreditCard className="w-6 h-6 text-green-500" />
                    <h3 className="text-xl font-bold text-foreground">Confirmar Pagamento</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Ao clicar em "Pagar Agora", você concorda com os termos e condições.
                  </p>
                  <div className="bg-muted rounded-lg p-4 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-foreground font-semibold">Valor Total:</span>
                      <span className="text-2xl font-bold text-green-500">R$ {total.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={processing}
                    className="w-full bg-green-600 text-white font-bold py-4 rounded-lg hover:bg-green-700 transition disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {processing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Processando Pagamento...
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-5 h-5" />
                        Pagar Agora
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4">
              {step > 1 && (
                <button
                  onClick={() => setStep(step - 1)}
                  disabled={processing}
                  className="px-6 py-3 border-2 border-red-500 text-red-500 font-bold rounded-lg hover:bg-red-500 hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Anterior
                </button>
              )}
              {step < 3 && (
                <button
                  onClick={() => setStep(step + 1)}
                  className="flex-1 bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition flex items-center justify-center gap-2"
                >
                  Próximo <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="border-2 border-red-500 rounded-lg bg-card p-6 h-fit">
            <h2 className="text-2xl font-bold text-foreground mb-4">Resumo do Pedido</h2>
            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.name} x {item.quantity}
                  </span>
                  <span className="text-foreground font-semibold">
                    R$ {(item.discounted_price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 space-y-2">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground text-sm">
                <span>Frete</span>
                <span>Grátis</span>
              </div>
              <div className="flex justify-between text-foreground font-bold text-lg pt-2 border-t border-border mt-2">
                <span>Total</span>
                <span className="text-red-500">R$ {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
