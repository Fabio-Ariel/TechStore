/**
 * Página de Login
 * Permite que usuários façam login com username e senha
 * Redireciona para dashboard após login bem-sucedido
 */

"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useAuth } from "@/lib/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export default function LoginPage() {
  const router = useRouter()
  const { login, isLoading } = useAuth()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    try {
      await login({ username, password })
      router.push("/shop")
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.detail ||
        err.response?.data?.message ||
        err.response?.data?.non_field_errors?.[0] ||
        err.message ||
        "Erro ao fazer login"

      setError(errorMessage)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <Card className="w-full max-w-md p-8 border-red-500/30">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-red-500 mb-2">TechStore</h1>
          <p className="text-gray-400">Faça login em sua conta</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded text-red-500 text-sm">{error}</div>
          )}

          <div className="space-y-2">
            <label htmlFor="username" className="text-sm font-medium text-gray-300">
              Usuário
            </label>
            <Input
              id="username"
              type="text"
              placeholder="Digite seu usuário"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isLoading}
              className="bg-secondary border-border"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-gray-300">
              Senha
            </label>
            <Input
              id="password"
              type="password"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              className="bg-secondary border-border"
            />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full bg-red-500 hover:bg-red-600 text-white">
            {isLoading ? "Carregando..." : "Entrar"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-400">
          Não tem conta?{" "}
          <Link href="/register" className="text-red-500 hover:text-red-600">
            Registre-se aqui
          </Link>
        </div>
      </Card>
    </div>
  )
}
