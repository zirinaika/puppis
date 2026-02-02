"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  FileCheck, 
  Search, 
  CheckCircle, 
  XCircle, 
  ImageIcon,
  Calendar,
  User,
  Package,
  MapPin
} from "lucide-react"

interface DeliveryRecord {
  id: string
  orderId: string
  customer: string
  address: string
  driver: string
  route: string
  weight: string
  status: "delivered" | "not_delivered"
  photo1: boolean
  photo2: boolean
  notes: string
  timestamp: string
  products: { name: string; qty: number }[]
}

const deliveryRecords: DeliveryRecord[] = [
  {
    id: "1",
    orderId: "PET-001",
    customer: "Maria Lopez",
    address: "Calle 120 #15-42, Apto 402, Usaquen",
    driver: "Carlos Mendez",
    route: "Usaquen-01",
    weight: "12kg",
    status: "delivered",
    photo1: true,
    photo2: true,
    notes: "Entregado en porteria",
    timestamp: "2026-02-01 09:45",
    products: [
      { name: "Alimento Premium Perro Adulto 10kg", qty: 1 },
      { name: "Pack de Snacks Dentales (x12)", qty: 1 }
    ]
  },
  {
    id: "2",
    orderId: "PET-002",
    customer: "Pet Shop Central",
    address: "Carrera 7 #116-50, Bodega Norte, Usaquen",
    driver: "Carlos Mendez",
    route: "Usaquen-01",
    weight: "25kg",
    status: "delivered",
    photo1: true,
    photo2: true,
    notes: "Recibio el encargado de bodega",
    timestamp: "2026-02-01 10:15",
    products: [
      { name: "Arena para Gato Absorbente 10kg", qty: 2 },
      { name: "Rascador Multiusos Madera", qty: 1 }
    ]
  },
  {
    id: "3",
    orderId: "PET-003",
    customer: "Juan Perez",
    address: "Av. Suba #115-20, Casa 15, Suba",
    driver: "Ana Rodriguez",
    route: "Suba-01",
    weight: "30kg",
    status: "not_delivered",
    photo1: true,
    photo2: true,
    notes: "Cliente ausente. Se intento contactar sin exito. Porteria cerrada.",
    timestamp: "2026-02-01 11:30",
    products: [
      { name: "Alimento Cachorro Raza Grande 15kg", qty: 2 }
    ]
  },
  {
    id: "4",
    orderId: "PET-004",
    customer: "Veterinaria Vida",
    address: "Calle 127 #20-15, Local 3, Usaquen",
    driver: "Carlos Mendez",
    route: "Usaquen-01",
    weight: "18kg",
    status: "delivered",
    photo1: true,
    photo2: true,
    notes: "",
    timestamp: "2026-02-01 10:45",
    products: [
      { name: "Medicamento Antiparasitario (caja x6)", qty: 3 },
      { name: "Shampoo Medicado 500ml", qty: 5 }
    ]
  },
  {
    id: "5",
    orderId: "PET-005",
    customer: "Andres Martinez",
    address: "Av. 1 de Mayo #38-55, Casa 12, Kennedy",
    driver: "Pedro Gomez",
    route: "Kennedy-01",
    weight: "15kg",
    status: "delivered",
    photo1: true,
    photo2: true,
    notes: "Entregado directamente al cliente",
    timestamp: "2026-02-01 14:20",
    products: [
      { name: "Alimento Premium Gato Adulto 8kg", qty: 1 },
      { name: "Arena Aglomerante 5kg", qty: 1 },
      { name: "Juguetes surtidos (pack x3)", qty: 1 }
    ]
  },
  {
    id: "6",
    orderId: "PET-006",
    customer: "Tienda Mascotas Felices",
    address: "Carrera 92 #146-80, Local 2, Suba",
    driver: "Ana Rodriguez",
    route: "Suba-01",
    weight: "20kg",
    status: "delivered",
    photo1: true,
    photo2: true,
    notes: "Pedido verificado por el administrador de la tienda",
    timestamp: "2026-02-01 12:10",
    products: [
      { name: "Comederos Acero Inoxidable M", qty: 6 },
      { name: "Correas Nylon Ajustables", qty: 8 }
    ]
  }
]

export default function AuditoriaPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "delivered" | "not_delivered">("all")

  const filteredRecords = deliveryRecords.filter(record => {
    const matchesSearch = 
      record.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.driver.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterStatus === "all" || record.status === filterStatus

    return matchesSearch && matchesFilter
  })

  // Stats
  const totalRecords = deliveryRecords.length
  const deliveredCount = deliveryRecords.filter(r => r.status === "delivered").length
  const notDeliveredCount = deliveryRecords.filter(r => r.status === "not_delivered").length
  const successRate = ((deliveredCount / totalRecords) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileCheck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalRecords}</p>
                <p className="text-xs text-muted-foreground">Registros Totales</p>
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
                <p className="text-2xl font-bold text-foreground">{deliveredCount}</p>
                <p className="text-xs text-muted-foreground">Entregados</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <XCircle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{notDeliveredCount}</p>
                <p className="text-xs text-muted-foreground">No Entregados</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
                <FileCheck className="h-5 w-5 text-chart-3" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{successRate}%</p>
                <p className="text-xs text-muted-foreground">Tasa de Exito</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Buscar por pedido, cliente o conductor..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button 
                variant={filterStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("all")}
              >
                Todos
              </Button>
              <Button 
                variant={filterStatus === "delivered" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("delivered")}
                className={filterStatus === "delivered" ? "bg-accent hover:bg-accent/90" : ""}
              >
                Entregados
              </Button>
              <Button 
                variant={filterStatus === "not_delivered" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("not_delivered")}
                className={filterStatus === "not_delivered" ? "bg-destructive hover:bg-destructive/90" : ""}
              >
                No Entregados
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Records Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileCheck className="h-5 w-5 text-primary" />
            Registro de Entregas
          </CardTitle>
          <CardDescription>
            Evidencia fotografica y estados de gestion de cada pedido
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRecords.map((record) => (
              <Card key={record.id} className="border overflow-hidden">
                <div className={`h-1 ${record.status === "delivered" ? "bg-accent" : "bg-destructive"}`} />
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-foreground">{record.orderId}</p>
                        {record.status === "delivered" ? (
                          <Badge className="bg-accent/10 text-accent border-0">Entregado</Badge>
                        ) : (
                          <Badge variant="destructive" className="bg-destructive/10 text-destructive border-0">Ausente</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{record.customer}</p>
                    </div>
                    <Badge variant="secondary">{record.weight}</Badge>
                  </div>

                  <div className="space-y-1 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3" />
                      <span className="truncate">{record.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-3 w-3" />
                      <span>{record.driver} - {record.route}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      <span>{record.timestamp}</span>
                    </div>
                  </div>

                  {/* Photo indicators */}
                  <div className="flex items-center gap-2">
                    <div className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${record.photo1 ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"}`}>
                      <ImageIcon className="h-3 w-3" />
                      Foto 1
                    </div>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${record.photo2 ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"}`}>
                      <ImageIcon className="h-3 w-3" />
                      Foto 2
                    </div>
                  </div>

                  {record.notes && (
                    <p className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                      {record.notes}
                    </p>
                  )}

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        Ver Detalles
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg">
                      <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                          <Package className="h-5 w-5 text-primary" />
                          Detalle de Entrega {record.orderId}
                        </DialogTitle>
                        <DialogDescription>
                          Informacion completa y evidencia del pedido
                        </DialogDescription>
                      </DialogHeader>

                      <div className="space-y-4">
                        {/* Status */}
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <span className="text-sm font-medium">Estado</span>
                          {record.status === "delivered" ? (
                            <Badge className="bg-accent text-accent-foreground gap-1">
                              <CheckCircle className="h-3 w-3" />
                              Entregado
                            </Badge>
                          ) : (
                            <Badge variant="destructive" className="gap-1">
                              <XCircle className="h-3 w-3" />
                              No Entregado
                            </Badge>
                          )}
                        </div>

                        {/* Customer info */}
                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase text-muted-foreground">Informacion del Cliente</p>
                          <div className="space-y-1 text-sm">
                            <p><span className="text-muted-foreground">Cliente:</span> {record.customer}</p>
                            <p><span className="text-muted-foreground">Direccion:</span> {record.address}</p>
                          </div>
                        </div>

                        {/* Delivery info */}
                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase text-muted-foreground">Informacion de Entrega</p>
                          <div className="space-y-1 text-sm">
                            <p><span className="text-muted-foreground">Conductor:</span> {record.driver}</p>
                            <p><span className="text-muted-foreground">Ruta:</span> {record.route}</p>
                            <p><span className="text-muted-foreground">Fecha/Hora:</span> {record.timestamp}</p>
                          </div>
                        </div>

                        {/* Products */}
                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase text-muted-foreground">Productos ({record.weight})</p>
                          <div className="space-y-1">
                            {record.products.map((product, idx) => (
                              <div key={idx} className="flex items-center justify-between text-sm p-2 bg-muted/30 rounded">
                                <span>{product.name}</span>
                                <Badge variant="secondary">x{product.qty}</Badge>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Photos */}
                        <div className="space-y-2">
                          <p className="text-xs font-semibold uppercase text-muted-foreground">Evidencia Fotografica</p>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                              <div className="text-center">
                                <ImageIcon className="h-8 w-8 text-muted-foreground mx-auto mb-1" />
                                <p className="text-xs text-muted-foreground">Foto Paquete</p>
                              </div>
                            </div>
                            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                              <div className="text-center">
                                <ImageIcon className="h-8 w-8 text-muted-foreground mx-auto mb-1" />
                                <p className="text-xs text-muted-foreground">Foto Fachada</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Notes */}
                        {record.notes && (
                          <div className="space-y-2">
                            <p className="text-xs font-semibold uppercase text-muted-foreground">Observaciones</p>
                            <p className="text-sm p-3 bg-muted/50 rounded-lg">{record.notes}</p>
                          </div>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredRecords.length === 0 && (
            <div className="text-center py-12">
              <FileCheck className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No se encontraron registros</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
