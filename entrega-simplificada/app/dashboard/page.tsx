"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Truck, Package, MapPin, Plus, Trash2, AlertCircle, CheckCircle, Clock } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface DeliveryStop {
  id: string
  address: string
  customer: string
  weight: number
}

interface Route {
  id: string
  name: string
  zone: string
  stops: DeliveryStop[]
  maxWeight: number
  driver: string | null
  status: "loading" | "ready" | "dispatched"
}

const initialRoutes: Route[] = [
  {
    id: "1",
    name: "Usaquen-01",
    zone: "Usaquen",
    maxWeight: 80,
    driver: "Carlos Mendez",
    status: "loading",
    stops: [
      { id: "1-1", address: "Calle 120 #15-42, Apto 402", customer: "Maria Lopez", weight: 12 },
      { id: "1-2", address: "Carrera 7 #116-50, Bodega Norte", customer: "Pet Shop Central", weight: 25 },
      { id: "1-3", address: "Calle 127 #20-15, Local 3", customer: "Veterinaria Vida", weight: 18 },
    ]
  },
  {
    id: "2",
    name: "Suba-01",
    zone: "Suba",
    maxWeight: 80,
    driver: "Ana Rodriguez",
    status: "ready",
    stops: [
      { id: "2-1", address: "Av. Suba #115-20, Casa 15", customer: "Juan Perez", weight: 30 },
      { id: "2-2", address: "Calle 140 #91-10, Recepcion", customer: "Conjunto Alamos", weight: 22 },
      { id: "2-3", address: "Carrera 92 #146-80, Local 2", customer: "Tienda Mascotas Felices", weight: 20 },
    ]
  },
  {
    id: "3",
    name: "Chapinero-01",
    zone: "Chapinero",
    maxWeight: 80,
    driver: null,
    status: "loading",
    stops: [
      { id: "3-1", address: "Calle 72 #10-25, Apto 801", customer: "Sofia Ramirez", weight: 8 },
      { id: "3-2", address: "Carrera 13 #63-42, Oficina 502", customer: "Clinica Animal", weight: 35 },
    ]
  },
  {
    id: "4",
    name: "Kennedy-01",
    zone: "Kennedy",
    maxWeight: 80,
    driver: "Pedro Gomez",
    status: "dispatched",
    stops: [
      { id: "4-1", address: "Av. 1 de Mayo #38-55, Casa 12", customer: "Andres Martinez", weight: 15 },
      { id: "4-2", address: "Calle 40 Sur #78-10, Local 5", customer: "Agropets Kennedy", weight: 28 },
      { id: "4-3", address: "Carrera 80 #34-22, Apto 201", customer: "Lucia Fernandez", weight: 12 },
      { id: "4-4", address: "Diagonal 38 Sur #81-45", customer: "Pet House", weight: 20 },
    ]
  }
]

export default function MonitoreoPage() {
  const [routes, setRoutes] = useState<Route[]>(initialRoutes)
  const [selectedRoute, setSelectedRoute] = useState<Route | null>(null)
  const [newStop, setNewStop] = useState({ address: "", customer: "", weight: "" })

  const getTotalWeight = (stops: DeliveryStop[]) => stops.reduce((sum, stop) => sum + stop.weight, 0)

  const getProgressColor = (current: number, max: number) => {
    const percentage = (current / max) * 100
    if (percentage >= 87.5) return "bg-accent" // 70+ kg
    if (percentage >= 75) return "bg-chart-3" // 60-69 kg
    return "bg-destructive" // < 60 kg
  }

  const getStatusBadge = (status: Route["status"]) => {
    switch (status) {
      case "loading":
        return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" /> Cargando</Badge>
      case "ready":
        return <Badge className="gap-1 bg-accent text-accent-foreground"><CheckCircle className="h-3 w-3" /> Listo</Badge>
      case "dispatched":
        return <Badge className="gap-1 bg-primary text-primary-foreground"><Truck className="h-3 w-3" /> En Ruta</Badge>
    }
  }

  const handleAddStop = () => {
    if (!selectedRoute || !newStop.address || !newStop.customer || !newStop.weight) return

    const weight = parseFloat(newStop.weight)
    if (isNaN(weight) || weight <= 0) {
      toast({ title: "Error", description: "El peso debe ser un numero valido mayor a 0", variant: "destructive" })
      return
    }

    const newStopData: DeliveryStop = {
      id: `${selectedRoute.id}-${Date.now()}`,
      address: newStop.address,
      customer: newStop.customer,
      weight
    }

    setRoutes(prev => prev.map(route => 
      route.id === selectedRoute.id 
        ? { ...route, stops: [...route.stops, newStopData] }
        : route
    ))

    setSelectedRoute(prev => prev ? { ...prev, stops: [...prev.stops, newStopData] } : null)
    setNewStop({ address: "", customer: "", weight: "" })
    toast({ title: "Parada agregada", description: `Se agrego ${newStop.customer} a la ruta` })
  }

  const handleRemoveStop = (stopId: string) => {
    if (!selectedRoute) return

    setRoutes(prev => prev.map(route => 
      route.id === selectedRoute.id 
        ? { ...route, stops: route.stops.filter(s => s.id !== stopId) }
        : route
    ))

    setSelectedRoute(prev => prev ? { ...prev, stops: prev.stops.filter(s => s.id !== stopId) } : null)
    toast({ title: "Parada eliminada", description: "La parada fue removida de la ruta" })
  }

  const handleForceDispatch = (routeId: string) => {
    setRoutes(prev => prev.map(route =>
      route.id === routeId ? { ...route, status: "dispatched" as const } : route
    ))
    toast({ 
      title: "Despacho forzado", 
      description: "La ruta ha sido despachada aunque no alcanza el minimo de 70kg"
    })
  }

  // Stats
  const totalRoutes = routes.length
  const activeRoutes = routes.filter(r => r.status === "dispatched").length
  const readyRoutes = routes.filter(r => r.status === "ready").length
  const totalWeight = routes.reduce((sum, r) => sum + getTotalWeight(r.stops), 0)

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalRoutes}</p>
                <p className="text-xs text-muted-foreground">Rutas Totales</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Truck className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{activeRoutes}</p>
                <p className="text-xs text-muted-foreground">En Ruta</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-chart-3" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{readyRoutes}</p>
                <p className="text-xs text-muted-foreground">Listas para Despachar</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalWeight} kg</p>
                <p className="text-xs text-muted-foreground">Carga Total</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Routes Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Monitoreo de Carga por Ruta
          </CardTitle>
          <CardDescription>
            Visualiza el estado de carga de cada ruta. El objetivo es mantener entre 70-80 kg por vehiculo.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {routes.map((route) => {
              const currentWeight = getTotalWeight(route.stops)
              const percentage = (currentWeight / route.maxWeight) * 100
              const isUnderWeight = currentWeight < 70

              return (
                <Card key={route.id} className="border">
                  <CardContent className="p-4 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground">{route.name}</h3>
                          {getStatusBadge(route.status)}
                        </div>
                        <p className="text-sm text-muted-foreground">{route.zone} - {route.stops.length} paradas</p>
                        {route.driver && (
                          <p className="text-xs text-muted-foreground mt-1">
                            <Truck className="h-3 w-3 inline mr-1" />
                            {route.driver}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-foreground">{currentWeight}</p>
                        <p className="text-xs text-muted-foreground">/ {route.maxWeight} kg</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Progress 
                        value={percentage} 
                        className="h-3"
                        style={{ 
                          // @ts-expect-error CSS custom property
                          "--progress-foreground": percentage >= 87.5 
                            ? "var(--accent)" 
                            : percentage >= 75 
                              ? "var(--chart-3)" 
                              : "var(--destructive)"
                        }}
                      />
                      <div className="flex items-center justify-between text-xs">
                        <span className={isUnderWeight ? "text-destructive font-medium" : "text-muted-foreground"}>
                          {isUnderWeight && <AlertCircle className="h-3 w-3 inline mr-1" />}
                          {percentage.toFixed(0)}% de capacidad
                        </span>
                        <span className="text-muted-foreground">
                          Meta: 70-80 kg
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 bg-transparent"
                            onClick={() => setSelectedRoute(route)}
                          >
                            Gestionar Puntos
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Gestionar Ruta {route.name}</DialogTitle>
                            <DialogDescription>
                              Agrega o elimina puntos de entrega. Peso actual: {getTotalWeight(selectedRoute?.stops || route.stops)} kg
                            </DialogDescription>
                          </DialogHeader>

                          <div className="space-y-4">
                            {/* Current stops */}
                            <div className="space-y-2">
                              <Label className="text-xs font-semibold uppercase text-muted-foreground">Paradas Actuales</Label>
                              {(selectedRoute?.stops || route.stops).map((stop) => (
                                <div key={stop.id} className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{stop.customer}</p>
                                    <p className="text-xs text-muted-foreground truncate">{stop.address}</p>
                                  </div>
                                  <Badge variant="secondary">{stop.weight} kg</Badge>
                                  <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="h-8 w-8 text-destructive hover:text-destructive"
                                    onClick={() => handleRemoveStop(stop.id)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </div>
                              ))}
                            </div>

                            {/* Add new stop */}
                            <div className="space-y-3 pt-4 border-t">
                              <Label className="text-xs font-semibold uppercase text-muted-foreground">Agregar Nueva Parada</Label>
                              <div className="space-y-2">
                                <Input 
                                  placeholder="Nombre del cliente"
                                  value={newStop.customer}
                                  onChange={(e) => setNewStop(prev => ({ ...prev, customer: e.target.value }))}
                                />
                                <Input 
                                  placeholder="Direccion completa"
                                  value={newStop.address}
                                  onChange={(e) => setNewStop(prev => ({ ...prev, address: e.target.value }))}
                                />
                                <div className="flex gap-2">
                                  <Input 
                                    placeholder="Peso (kg)"
                                    type="number"
                                    value={newStop.weight}
                                    onChange={(e) => setNewStop(prev => ({ ...prev, weight: e.target.value }))}
                                    className="w-24"
                                  />
                                  <Button onClick={handleAddStop} className="flex-1 gap-2">
                                    <Plus className="h-4 w-4" />
                                    Agregar Parada
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      {isUnderWeight && route.status !== "dispatched" && (
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => handleForceDispatch(route.id)}
                        >
                          Forzar Despacho
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
