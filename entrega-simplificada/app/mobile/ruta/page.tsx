"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft, 
  MapPin, 
  Package, 
  Navigation, 
  CheckCircle,
  Clock,
  ChevronRight,
  ExternalLink
} from "lucide-react"
import Link from "next/link"

interface DeliveryStop {
  id: string
  order: number
  orderId: string
  customer: string
  address: string
  weight: string
  status: "pending" | "completed" | "skipped"
  products: { name: string; qty: number; sku: string }[]
}

const deliveryStops: DeliveryStop[] = [
  {
    id: "1",
    order: 1,
    orderId: "PET-001",
    customer: "Apartamento 402",
    address: "Calle 120 #15-42, Usaquen",
    weight: "12kg",
    status: "completed",
    products: [
      { name: "Alimento Premium Perro Adulto", qty: 1, sku: "ALIM-001" },
      { name: "Pack de Snacks Dentales (x12)", qty: 1, sku: "SNAC-099" }
    ]
  },
  {
    id: "2",
    order: 2,
    orderId: "PET-002",
    customer: "Bodega Norte",
    address: "Carrera 7 #116-50, Usaquen",
    weight: "25kg",
    status: "pending",
    products: [
      { name: "Arena para Gato Absorbente 10kg", qty: 2, sku: "AREN-042" },
      { name: "Rascador Multiusos Madera", qty: 1, sku: "ACC-500" },
      { name: "Comedero Automatico Wi-Fi", qty: 1, sku: "TECH-101" }
    ]
  },
  {
    id: "3",
    order: 3,
    orderId: "PET-003",
    customer: "Tienda Express",
    address: "Calle 127 #20-15, Local 3, Usaquen",
    weight: "8kg",
    status: "pending",
    products: [
      { name: "Juguete Mordedor Goma Dura", qty: 5, sku: "JUG-331" },
      { name: "Shampoo Neutro Mascota 500ml", qty: 3, sku: "ASEO-222" }
    ]
  },
  {
    id: "4",
    order: 4,
    orderId: "PET-004",
    customer: "Recepcion Principal",
    address: "Av. 19 #134-20, Conjunto Parques, Usaquen",
    weight: "30kg",
    status: "pending",
    products: [
      { name: "Alimento Cachorro Raza Grande 15kg", qty: 2, sku: "ALIM-555" }
    ]
  }
]

export default function RutaPage() {
  const [stops] = useState<DeliveryStop[]>(deliveryStops)

  const completedStops = stops.filter(s => s.status === "completed").length
  const totalStops = stops.length
  const progress = (completedStops / totalStops) * 100

  const totalWeight = stops.reduce((sum, stop) => {
    const weight = parseInt(stop.weight)
    return sum + (isNaN(weight) ? 0 : weight)
  }, 0)

  const openInMaps = (address: string) => {
    const encoded = encodeURIComponent(address + ", Bogota, Colombia")
    window.open(`https://www.google.com/maps/search/?api=1&query=${encoded}`, "_blank")
  }

  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto shadow-2xl bg-background">
      {/* Header */}
      <header className="p-4 flex items-center gap-4 bg-card border-b sticky top-0 z-10">
        <Link href="/mobile">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="font-bold text-lg text-foreground">Ruta Usaquen-01</h1>
          <p className="text-xs text-muted-foreground">75.4 KM Total - {totalWeight} kg Carga</p>
        </div>
        <Badge className="bg-accent text-accent-foreground">
          {completedStops}/{totalStops}
        </Badge>
      </header>

      {/* Progress bar */}
      <div className="px-4 py-2 bg-card border-b">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
          <span>Progreso de ruta</span>
          <span>{progress.toFixed(0)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-accent transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Stops list */}
      <main className="flex-1 p-4 space-y-3 overflow-y-auto">
        {stops.map((stop, index) => {
          const isCompleted = stop.status === "completed"
          const isNext = !isCompleted && stops.slice(0, index).every(s => s.status === "completed")

          return (
            <Card 
              key={stop.id} 
              className={`overflow-hidden transition-all ${
                isCompleted ? "opacity-60" : isNext ? "border-2 border-primary shadow-md" : ""
              }`}
            >
              <CardContent className="p-0">
                {/* Status indicator */}
                <div className={`h-1 ${isCompleted ? "bg-accent" : isNext ? "bg-primary" : "bg-muted"}`} />
                
                <div className="p-4 space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        isCompleted 
                          ? "bg-accent text-accent-foreground" 
                          : isNext 
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                      }`}>
                        {isCompleted ? <CheckCircle className="h-4 w-4" /> : stop.order}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{stop.customer}</p>
                        <p className="text-xs text-muted-foreground font-mono">{stop.orderId}</p>
                      </div>
                    </div>
                    <Badge variant="secondary">{stop.weight}</Badge>
                  </div>

                  {/* Address */}
                  <button
                    onClick={() => openInMaps(stop.address)}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors text-left w-full"
                  >
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span className="flex-1">{stop.address}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </button>

                  {/* Products preview */}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Package className="h-3 w-3" />
                    <span>{stop.products.length} productos</span>
                    <span className="text-muted-foreground/50">|</span>
                    <span className="truncate">{stop.products.map(p => p.name).join(", ")}</span>
                  </div>

                  {/* Actions */}
                  {!isCompleted && (
                    <div className="flex gap-2 pt-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 gap-1 bg-transparent"
                        onClick={() => openInMaps(stop.address)}
                      >
                        <Navigation className="h-4 w-4" />
                        Navegar
                      </Button>
                      <Link href={`/mobile/entrega/${stop.id}`} className="flex-1">
                        <Button 
                          size="sm" 
                          className={`w-full gap-1 ${isNext ? "bg-primary" : ""}`}
                          disabled={!isNext}
                        >
                          Entregar
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  )}

                  {isCompleted && (
                    <div className="flex items-center gap-2 text-xs text-accent pt-1">
                      <CheckCircle className="h-3 w-3" />
                      <span>Entrega completada</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </main>

      {/* Footer summary */}
      <footer className="p-4 bg-card border-t space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Tiempo estimado restante</span>
          </div>
          <span className="font-semibold text-foreground">2h 45min</span>
        </div>
        {completedStops === totalStops && (
          <Link href="/mobile">
            <Button className="w-full bg-accent hover:bg-accent/90" size="lg">
              Finalizar Ruta
            </Button>
          </Link>
        )}
      </footer>
    </div>
  )
}
