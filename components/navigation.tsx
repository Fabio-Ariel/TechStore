"use client"

import Link from "next/link"
import { useAuth } from "@/lib/contexts/auth-context"
import { CartButton } from "./cart-button"
import { ThemeToggle } from "./theme-toggle"

export function Navigation() {
  const { logout } = useAuth()

  return (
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
          <Link href="/about" className="text-foreground hover:text-red-500 transition">
            SOBRE
          </Link>
          <Link href="/contact" className="text-foreground hover:text-red-500 transition">
            CONTATO
          </Link>
          <CartButton />
          <ThemeToggle />
          <button onClick={logout} className="text-foreground hover:text-red-500 transition font-semibold">
            SAIR
          </button>
        </div>
      </div>
    </nav>
  )
}
