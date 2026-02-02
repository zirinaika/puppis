"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, MapPin, Truck, ChevronRight, Navigation, Clock } from "lucide-react"
import Link from "next/link"

interface AssignedRoute {
  id: string
  name: string
  zone: string
  totalKm: number
  totalWeight: number
  stops: number
  estimatedTime: string
}

const mockRoute: AssignedRoute = {
  id: "1",
  name: "Usaquen-01",
  zone: "Usaquen",
  totalKm: 75.4,
  totalWeight: 75,
  stops: 5,
  estimatedTime: "3h 20min"
}

export default function MobileHomePage() {
  const [hasRoute] = useState(true)

  if (!hasRoute) {
    return (
      <div className="min-h-screen flex flex-col max-w-md mx-auto">
        {/* Header */}
        <header className="p-4 bg-card border-b sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Package className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-foreground">Pet Logistics</h1>
              <p className="text-xs text-muted-foreground">Terminal Repartidor</p>
            </div>
          </div>
        </header>

        {/* Empty state */}
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto">
              <Truck className="h-10 w-10 text-muted-foreground" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Sin rutas asignadas</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Espera a que el administrador te asigne una nueva ruta de entrega
              </p>
            </div>
            <Button variant="outline" className="mt-4 bg-transparent">
              Actualizar
            </Button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto shadow-2xl">
      {/* Header */}
      <header className="p-4 bg-card border-b sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Package className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-foreground">Pet Logistics</h1>
              <p className="text-xs text-muted-foreground">Terminal Repartidor</p>
            </div>
          </div>
          <Badge className="bg-accent text-accent-foreground">En linea</Badge>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 p-4 space-y-4 overflow-y-auto">
        {/* Driver info */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg font-bold text-primary">CM</span>
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">Carlos Mendez</p>
                <p className="text-xs text-muted-foreground">Moto XYZ-123</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Hoy</p>
                <p className="text-sm font-semibold text-foreground">12 entregas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assigned route */}
        <Card className="border-2 border-primary/20 bg-primary/5">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Navigation className="h-4 w-4 text-primary" />
                Ruta Asignada
              </CardTitle>
              <Badge variant="outline" className="bg-accent/10 text-accent border-accent">
                Activa
              </Badge>
            </div>
            <CardDescription>Nueva ruta disponible para iniciar</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-foreground">{mockRoute.name}</p>
                <p className="text-sm text-muted-foreground">{mockRoute.zone}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-accent">{mockRoute.totalKm} KM</p>
                <p className="text-xs text-muted-foreground">Recorrido total</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-card rounded-lg">
                <Package className="h-5 w-5 mx-auto mb-1 text-primary" />
                <p className="text-lg font-bold text-foreground">{mockRoute.totalWeight}</p>
                <p className="text-[10px] text-muted-foreground uppercase">KG Carga</p>
              </div>
              <div className="text-center p-3 bg-card rounded-lg">
                <MapPin className="h-5 w-5 mx-auto mb-1 text-primary" />
                <p className="text-lg font-bold text-foreground">{mockRoute.stops}</p>
                <p className="text-[10px] text-muted-foreground uppercase">Paradas</p>
              </div>
              <div className="text-center p-3 bg-card rounded-lg">
                <Clock className="h-5 w-5 mx-auto mb-1 text-primary" />
                <p className="text-lg font-bold text-foreground">{mockRoute.estimatedTime.split(" ")[0]}</p>
                <p className="text-[10px] text-muted-foreground uppercase">Est. Tiempo</p>
              </div>
            </div>

            <div className="p-3 bg-accent/10 rounded-lg">
              <p className="text-xs text-accent font-medium text-center">
                Esta ruta cumple con el estandar de eficiencia (70-80 km)
              </p>
            </div>

            <Link href="/mobile/ruta" className="block">
              <Button className="w-full h-14 text-lg font-bold gap-2" size="lg">
                Iniciar Ruta
                <ChevronRight className="h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Quick stats */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Resumen del Dia</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">KM Recorridos</p>
                <p className="text-xl font-bold text-foreground">74.5 km</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Tiempo Activo</p>
                <p className="text-xl font-bold text-foreground">5h 42min</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Bottom navigation */}
      <footer className="p-4 bg-card border-t">
        <Link href="/">
          <Button variant="outline" className="w-full bg-transparent">
            Volver al Inicio
          </Button>
        </Link>
      </footer>
    </div>
  )
}
