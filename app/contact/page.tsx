"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: "", email: "", subject: "", message: "" })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="text-5xl font-bold text-foreground mb-4 text-center">Fale Conosco</h1>
        <p className="text-center text-muted-foreground mb-12">
          Tem dúvidas? Adoraríamos ouvir você. Envie-nos uma mensagem e responderemos o mais rápido possível.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-lg border border-border">
          <div>
            <label className="block text-foreground font-semibold mb-2">Nome</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Seu nome"
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="seu@email.com"
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Assunto</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Assunto"
            />
          </div>

          <div>
            <label className="block text-foreground font-semibold mb-2">Mensagem</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 bg-input border border-border rounded text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Sua mensagem"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded transition"
          >
            {submitted ? "Mensagem Enviada!" : "Enviar Mensagem"}
          </button>
        </form>

        {submitted && (
          <div className="mt-6 p-4 bg-green-500/20 border border-green-500/50 rounded text-green-400 text-center font-semibold">
            Obrigado! Entraremos em contato em breve.
          </div>
        )}
      </div>
    </main>
  )
}
