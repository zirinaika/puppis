"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Truck, MapPin, Package, TrendingUp, AlertTriangle, CheckCircle, Scale, BarChart3 } from "lucide-react"

interface Driver {
  id: string
  name: string
  vehicle: string
  currentRoute: string | null
  kmToday: number
  kmWeek: number
  kmMonth: number
  deliveriesToday: number
  deliveriesWeek: number
  deliveriesMonth: number
  currentLoadKg: number
  status: "active" | "available" | "offline"
  rating: number
}

const drivers: Driver[] = [
  { 
    id: "1", 
    name: "Carlos Mendez", 
    vehicle: "Moto XYZ-123", 
    currentRoute: "Usaquen-01",
    kmToday: 32.5,
    kmWeek: 245.8,
    kmMonth: 982.3,
    deliveriesToday: 8,
    deliveriesWeek: 62,
    deliveriesMonth: 248,
    currentLoadKg: 72,
    status: "active",
    rating: 4.8
  },
  { 
    id: "2", 
    name: "Ana Rodriguez", 
    vehicle: "Moto ABC-456", 
    currentRoute: "Suba-01",
    kmToday: 28.2,
    kmWeek: 238.5,
    kmMonth: 975.1,
    deliveriesToday: 7,
    deliveriesWeek: 58,
    deliveriesMonth: 242,
    currentLoadKg: 75,
    status: "active",
    rating: 4.9
  },
  { 
    id: "3", 
    name: "Pedro Gomez", 
    vehicle: "Moto DEF-789", 
    currentRoute: "Kennedy-01",
    kmToday: 35.0,
    kmWeek: 252.3,
    kmMonth: 998.7,
    deliveriesToday: 9,
    deliveriesWeek: 65,
    deliveriesMonth: 255,
    currentLoadKg: 78,
    status: "active",
    rating: 4.7
  },
  { 
    id: "4", 
    name: "Maria Torres", 
    vehicle: "Moto GHI-012", 
    currentRoute: null,
    kmToday: 0,
    kmWeek: 195.3,
    kmMonth: 820.5,
    deliveriesToday: 0,
    deliveriesWeek: 48,
    deliveriesMonth: 195,
    currentLoadKg: 0,
    status: "available",
    rating: 4.6
  },
  { 
    id: "5", 
    name: "Luis Hernandez", 
    vehicle: "Moto JKL-345", 
    currentRoute: null,
    kmToday: 0,
    kmWeek: 242.8,
    kmMonth: 968.2,
    deliveriesToday: 0,
    deliveriesWeek: 60,
    deliveriesMonth: 238,
    currentLoadKg: 0,
    status: "available",
    rating: 4.8
  },
  { 
    id: "6", 
    name: "Sofia Ramirez", 
    vehicle: "Moto MNO-678", 
    currentRoute: null,
    kmToday: 0,
    kmWeek: 180.0,
    kmMonth: 750.0,
    deliveriesToday: 0,
    deliveriesWeek: 42,
    deliveriesMonth: 175,
    currentLoadKg: 0,
    status: "offline",
    rating: 4.5
  },
]

export default function ConductoresPage() {
  const [periodo, setPeriodo] = useState<"hoy" | "semana" | "mes">("semana")

  // Calcular KM segun periodo
  const getKmByPeriod = (driver: Driver) => {
    switch (periodo) {
      case "hoy": return driver.kmToday
      case "semana": return driver.kmWeek
      case "mes": return driver.kmMonth
    }
  }

  const getDeliveriesByPeriod = (driver: Driver) => {
    switch (periodo) {
      case "hoy": return driver.deliveriesToday
      case "semana": return driver.deliveriesWeek
      case "mes": return driver.deliveriesMonth
    }
  }

  // Calcular promedio de KM del equipo para determinar equidad
  const activeDriversData = drivers.filter(d => d.status !== "offline")
  const avgKmTeam = activeDriversData.reduce((sum, d) => sum + getKmByPeriod(d), 0) / activeDriversData.length || 0

  // Desviacion permitida: 10% del promedio
  const tolerancia = avgKmTeam * 0.10

  // Estado de equidad: si esta dentro del +/- 10% del promedio
  const getEquityStatus = (km: number) => {
    if (km === 0) return "inactive"
    const diff = km - avgKmTeam
    if (Math.abs(diff) <= tolerancia) return "balanced" // Equilibrado
    if (diff > tolerancia) return "over" // Por encima del promedio
    return "under" // Por debajo del promedio
  }

  const getEquityStatusColor = (status: string) => {
    switch (status) {
      case "balanced": return "text-accent"
      case "over": return "text-chart-3"
      case "under": return "text-destructive"
      default: return "text-muted-foreground"
    }
  }

  const getEquityIcon = (status: string) => {
    switch (status) {
      case "balanced": return <CheckCircle className="h-4 w-4 text-accent" />
      case "over": return <AlertTriangle className="h-4 w-4 text-chart-3" />
      case "under": return <AlertTriangle className="h-4 w-4 text-destructive" />
      default: return null
    }
  }

  const getEquityBadge = (status: string) => {
    switch (status) {
      case "balanced": return <Badge className="bg-accent/10 text-accent border-accent/20">Equilibrado</Badge>
      case "over": return <Badge variant="outline" className="text-chart-3 border-chart-3/50">Sobre promedio</Badge>
      case "under": return <Badge variant="outline" className="text-destructive border-destructive/50">Bajo promedio</Badge>
      default: return <Badge variant="secondary">Sin actividad</Badge>
    }
  }

  // Carga actual (70-80 kg)
  const getLoadStatus = (kg: number) => {
    if (kg === 0) return "empty"
    if (kg >= 70 && kg <= 80) return "optimal"
    if (kg < 70) return "under"
    return "over"
  }

  const getLoadStatusColor = (status: string) => {
    switch (status) {
      case "optimal": return "text-accent"
      case "under": return "text-chart-3"
      case "over": return "text-destructive"
      default: return "text-muted-foreground"
    }
  }

  const getStatusBadge = (status: Driver["status"]) => {
    switch (status) {
      case "active":
        return <Badge className="bg-accent text-accent-foreground">Activo</Badge>
      case "available":
        return <Badge variant="outline" className="text-primary border-primary">Disponible</Badge>
      case "offline":
        return <Badge variant="secondary">Desconectado</Badge>
    }
  }

  // Stats
  const activeDrivers = drivers.filter(d => d.status === "active").length
  const balancedDrivers = activeDriversData.filter(d => getEquityStatus(getKmByPeriod(d)) === "balanced").length
  const totalKm = activeDriversData.reduce((sum, d) => sum + getKmByPeriod(d), 0)
  const totalDeliveries = activeDriversData.reduce((sum, d) => sum + getDeliveriesByPeriod(d), 0)

  // Ordenar por km (menor a mayor para priorizar asignacion a quien tiene menos)
  const rankedDrivers = [...drivers].sort((a, b) => getKmByPeriod(a) - getKmByPeriod(b))

  // Calcular desviacion estandar para mostrar equidad general
  const variance = activeDriversData.reduce((sum, d) => sum + Math.pow(getKmByPeriod(d) - avgKmTeam, 2), 0) / activeDriversData.length
  const stdDev = Math.sqrt(variance)
  const equityScore = Math.max(0, 100 - (stdDev / avgKmTeam * 100))

  const periodoLabel = periodo === "hoy" ? "Hoy" : periodo === "semana" ? "Esta Semana" : "Este Mes"

  return (
    <div className="space-y-6">
      {/* Periodo Selector */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Sistema de Equidad de Rutas</h2>
          <p className="text-sm text-muted-foreground">Distribucion equilibrada de KM entre conductores</p>
        </div>
        <Select value={periodo} onValueChange={(v) => setPeriodo(v as "hoy" | "semana" | "mes")}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="hoy">Hoy</SelectItem>
            <SelectItem value="semana">Esta Semana</SelectItem>
            <SelectItem value="mes">Este Mes</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Scale className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{equityScore.toFixed(0)}%</p>
                <p className="text-xs text-muted-foreground">Indice de Equidad</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{balancedDrivers}/{activeDriversData.length}</p>
                <p className="text-xs text-muted-foreground">Conductores Equilibrados</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
                <BarChart3 className="h-5 w-5 text-chart-3" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{avgKmTeam.toFixed(1)}</p>
                <p className="text-xs text-muted-foreground">KM Promedio {periodoLabel}</p>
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
                <p className="text-2xl font-bold text-foreground">{totalDeliveries}</p>
                <p className="text-xs text-muted-foreground">Entregas {periodoLabel}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alerta de Equidad */}
      {equityScore < 80 && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
              <div>
                <p className="font-medium text-foreground">Desbalance detectado en la distribucion de rutas</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Algunos conductores tienen significativamente mas o menos KM que el promedio. 
                  Considera reasignar rutas para equilibrar la carga de trabajo.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Ranking Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Ranking de Equidad - {periodoLabel}
          </CardTitle>
          <CardDescription>
            Ordenado por KM (menor a mayor). Priorizar asignacion de nuevas rutas a quienes tienen menos KM.
            Rango optimo de carga: 70-80 kg por ruta.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">Prioridad</TableHead>
                <TableHead>Conductor</TableHead>
                <TableHead>KM Acumulados</TableHead>
                <TableHead className="hidden md:table-cell">Carga Actual</TableHead>
                <TableHead className="hidden sm:table-cell">Entregas</TableHead>
                <TableHead>Equidad</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rankedDrivers.map((driver, index) => {
                const km = getKmByPeriod(driver)
                const equityStatus = getEquityStatus(km)
                const loadStatus = getLoadStatus(driver.currentLoadKg)
                const deliveries = getDeliveriesByPeriod(driver)
                const diffFromAvg = km - avgKmTeam

                return (
                  <TableRow key={driver.id} className={driver.status === "offline" ? "opacity-50" : ""}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold text-lg ${
                          driver.status !== "offline" && index < 2 
                            ? "text-accent" 
                            : "text-muted-foreground"
                        }`}>
                          {index + 1}
                        </span>
                        {driver.status !== "offline" && index < 2 && (
                          <Badge variant="outline" className="text-xs text-accent border-accent/50">
                            Prioridad
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{driver.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{driver.vehicle}</span>
                          {driver.currentRoute && (
                            <>
                              <span>-</span>
                              <Badge variant="outline" className="text-xs gap-1">
                                <MapPin className="h-2.5 w-2.5" />
                                {driver.currentRoute}
                              </Badge>
                            </>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold ${getEquityStatusColor(equityStatus)}`}>
                            {km.toFixed(1)} km
                          </span>
                          {getEquityIcon(equityStatus)}
                        </div>
                        {km > 0 && (
                          <div className="flex items-center gap-2">
                            <Progress 
                              value={Math.min((km / (avgKmTeam * 1.2)) * 100, 100)} 
                              className="h-1.5 w-24"
                            />
                            <span className={`text-xs ${diffFromAvg >= 0 ? "text-chart-3" : "text-destructive"}`}>
                              {diffFromAvg >= 0 ? "+" : ""}{diffFromAvg.toFixed(1)}
                            </span>
                          </div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {driver.currentLoadKg > 0 ? (
                        <div className="flex items-center gap-2">
                          <span className={`font-medium ${getLoadStatusColor(loadStatus)}`}>
                            {driver.currentLoadKg} kg
                          </span>
                          {loadStatus === "optimal" && <CheckCircle className="h-3.5 w-3.5 text-accent" />}
                          {loadStatus === "under" && <AlertTriangle className="h-3.5 w-3.5 text-chart-3" />}
                          {loadStatus === "over" && <AlertTriangle className="h-3.5 w-3.5 text-destructive" />}
                        </div>
                      ) : (
                        <span className="text-muted-foreground text-sm">-</span>
                      )}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <span className="font-medium text-foreground">{deliveries}</span>
                    </TableCell>
                    <TableCell>
                      {getEquityBadge(equityStatus)}
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(driver.status)}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardContent className="p-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-semibold uppercase text-muted-foreground mb-2">Estado de Equidad KM</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-muted-foreground">Equilibrado (+-10% del promedio)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-chart-3" />
                  <span className="text-muted-foreground">Sobre el promedio</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <span className="text-muted-foreground">Bajo el promedio</span>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase text-muted-foreground mb-2">Carga por Ruta</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-muted-foreground">70-80 kg (Optimo)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-chart-3" />
                  <span className="text-muted-foreground">{'<'} 70 kg (Bajo)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <span className="text-muted-foreground">{'>'} 80 kg (Excedido)</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
