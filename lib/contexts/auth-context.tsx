"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import type { AuthContextType, LoginCredentials, User } from "@/lib/types"
import apiClient from "@/lib/api-client"

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Valida sessão ao montar o componente
  useEffect(() => {
    const validateSession = async () => {
      const token = localStorage.getItem("access_token")

      if (!token) {
        setIsLoading(false)
        return
      }

      try {
        await apiClient.get("/v1/products/")
        setIsAuthenticated(true)
        setIsLoading(false)
      } catch (error) {
        localStorage.removeItem("access_token")
        localStorage.removeItem("refresh_token")
        setIsAuthenticated(false)
        setIsLoading(false)
      }
    }

    validateSession()
  }, [])

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true)
    try {
      const response = await apiClient.post("/token/", credentials)

      const { access, refresh } = response.data

      localStorage.setItem("access_token", access)
      localStorage.setItem("refresh_token", refresh)
      localStorage.setItem("username", credentials.username)

      apiClient.defaults.headers.common.Authorization = `Bearer ${access}`
      setIsAuthenticated(true)
    } catch (error) {
      console.error("Login failed:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
    // localStorage.removeItem("username") - commented out to persist cart
    setUser(null)
    setIsAuthenticated(false)
    window.location.href = "/login"
  }

  const register = async (email: string, username: string, password: string) => {
    setIsLoading(true)
    try {
      await apiClient.post("/v1/users/register/", {
        email,
        username,
        password,
      })
      await login({ username, password })
    } catch (error) {
      console.error("Registration failed:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        isLoading,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider")
  }
  return context
}
