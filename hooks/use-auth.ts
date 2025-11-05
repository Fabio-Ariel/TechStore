"use client"

/**
 * Hook customizado para acessar o contexto de autenticação
 * Fornece acesso fácil ao estado e funções de autenticação
 */

import { useContext } from "react"
import { AuthContext } from "@/lib/contexts/auth-context"

export function useAuthHook() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuthHook deve ser usado dentro de AuthProvider")
  }
  return context
}
