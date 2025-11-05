"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingCart, X } from "lucide-react"
import { useCart } from "./cart-context"

export function CartButton() {
  const { itemCount, cart, total } = useCart()
  const [showDropdown, setShowDropdown] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="relative text-foreground hover:text-red-500 transition"
      >
        <ShoppingCart className="w-6 h-6" />
        {itemCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {itemCount}
          </span>
        )}
      </button>

      {showDropdown && (
        <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-xl z-50">
          <div className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-foreground">Carrinho de Compras</h3>
              <button onClick={() => setShowDropdown(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="text-muted-foreground text-sm py-4 text-center">Seu carrinho está vazio</p>
            ) : (
              <>
                <div className="max-h-48 overflow-y-auto space-y-3 mb-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-2 pb-2 border-b border-border">
                      <img
                        src={item.image_url || "/placeholder.svg"}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qtd: {item.quantity}</p>
                        <p className="text-sm font-semibold text-red-500">
                          R$ {(item.discounted_price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-3">
                  <div className="flex justify-between mb-3">
                    <span className="font-semibold text-foreground">Total:</span>
                    <span className="font-bold text-red-500">R$ {total.toFixed(2)}</span>
                  </div>
                  <Link
                    href="/cart"
                    className="block w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded text-center transition"
                    onClick={() => setShowDropdown(false)}
                  >
                    Ver Carrinho
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
