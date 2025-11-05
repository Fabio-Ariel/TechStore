"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react"
import { useCart } from "@/components/cart-context"

export default function Cart() {
  const router = useRouter()
  const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart()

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
            <Link href="/cart" className="text-foreground hover:text-red-500 transition text-red-500">
              CARRINHO ({cart.length})
            </Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <h1 className="text-4xl font-bold text-foreground mb-8">Carrinho de Compras</h1>

        {cart.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-lg mb-6">Seu carrinho está vazio</p>
            <Link
              href="/shop"
              className="inline-block bg-red-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-red-600 transition"
            >
              Continuar Comprando
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="border-2 border-red-500 rounded-lg bg-card p-6 flex gap-6">
                  {/* Product Image */}
                  <div className="w-24 h-24 flex-shrink-0 bg-muted rounded-lg overflow-hidden flex items-center justify-center">
                    <img
                      src={item.image_url || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <Link href={`/products/${item.id}`}>
                      <h3 className="text-lg font-bold text-foreground hover:text-red-500 transition">{item.name}</h3>
                    </Link>
                    <p className="text-sm text-muted-foreground mt-1">Preço: R$ {item.discounted_price.toFixed(2)}</p>
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-foreground font-semibold w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="text-right">
                    <p className="text-foreground font-bold">R$ {(item.discounted_price * item.quantity).toFixed(2)}</p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-400 transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-2 border-red-500 rounded-lg bg-card p-6 h-fit">
              <h2 className="text-2xl font-bold text-foreground mb-4">Resumo do Pedido</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Itens ({cart.length})</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between text-foreground font-bold text-lg">
                  <span>Total</span>
                  <span className="text-red-500">R$ {total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => router.push("/checkout")}
                className="w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition mb-3"
              >
                Finalizar Compra
              </button>

              <button
                onClick={clearCart}
                className="w-full bg-muted text-muted-foreground font-semibold py-2 rounded-lg hover:bg-muted/80 transition"
              >
                Limpar Carrinho
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
