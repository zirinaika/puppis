"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Monitor, Smartphone, Package, Truck, MapPin, Shield } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Package className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Pet Logistics</h1>
              <p className="text-xs text-muted-foreground">Sistema de Entregas</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-4">
            <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Panel Admin
            </Link>
            <Link href="/mobile" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              App Repartidor
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Truck className="h-4 w-4" />
            Logistica para Mascotas
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance leading-tight">
            Plataforma Unificada de Logistica
          </h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Gestiona la distribucion de suministros para mascotas con monitoreo en tiempo real, 
            rutas optimizadas entre 70-80 km y control total de tu flota de repartidores.
          </p>
        </div>
      </section>

      {/* Access Cards */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Dashboard Card */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/30">
            <CardHeader className="space-y-1">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                <Monitor className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">Panel Administrativo</CardTitle>
              <CardDescription>
                Control centralizado para jefes de operaciones y despachadores
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent" />
                  Monitoreo de rutas en tiempo real
                </li>
                <li className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-accent" />
                  Ranking de equidad de conductores
                </li>
                <li className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-accent" />
                  Auditoria de evidencias digitales
                </li>
              </ul>
              <Link href="/dashboard" className="block">
                <Button className="w-full" size="lg">
                  Acceder al Dashboard
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Mobile App Card */}
          <Card className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-accent/30">
            <CardHeader className="space-y-1">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-2 group-hover:bg-accent/20 transition-colors">
                <Smartphone className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-xl">Terminal Repartidor</CardTitle>
              <CardDescription>
                Herramienta movil para conductores de campo
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-primary" />
                  Lista de entregas optimizada
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Navegacion integrada con Maps
                </li>
                <li className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  Registro de evidencia fotografica
                </li>
              </ul>
              <Link href="/mobile" className="block">
                <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent" size="lg">
                  Abrir Terminal Movil
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-card border-t">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
            <div className="space-y-1">
              <p className="text-3xl font-bold text-primary">70-80</p>
              <p className="text-sm text-muted-foreground">KM por Ruta</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-accent">100%</p>
              <p className="text-sm text-muted-foreground">Evidencia Digital</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-primary">24/7</p>
              <p className="text-sm text-muted-foreground">Monitoreo Activo</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-accent">0</p>
              <p className="text-sm text-muted-foreground">Papel Requerido</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Pet Logistics - Sistema de Gestion de Entregas para Suministros de Mascotas</p>
        </div>
      </footer>
    </div>
  )
}
