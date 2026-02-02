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
  DialogFooter,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table"
import { 
  Users, 
  Search, 
  CheckCircle, 
  XCircle, 
  Clock,
  UserPlus,
  Shield,
  Mail,
  Calendar,
  MoreHorizontal
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "@/hooks/use-toast"

interface User {
  id: string
  name: string
  email: string
  registeredAt: string
  status: "pending" | "authorized" | "rejected"
  vehicle?: string
}

const initialUsers: User[] = [
  {
    id: "1",
    name: "Roberto Sanchez",
    email: "roberto.sanchez@email.com",
    registeredAt: "2026-02-01 08:30",
    status: "pending",
    vehicle: "Moto PQR-111"
  },
  {
    id: "2",
    name: "Laura Gomez",
    email: "laura.gomez@email.com",
    registeredAt: "2026-01-31 14:15",
    status: "pending",
    vehicle: "Moto STU-222"
  },
  {
    id: "3",
    name: "Carlos Mendez",
    email: "carlos.mendez@email.com",
    registeredAt: "2026-01-15 09:00",
    status: "authorized",
    vehicle: "Moto XYZ-123"
  },
  {
    id: "4",
    name: "Ana Rodriguez",
    email: "ana.rodriguez@email.com",
    registeredAt: "2026-01-14 11:30",
    status: "authorized",
    vehicle: "Moto ABC-456"
  },
  {
    id: "5",
    name: "Pedro Gomez",
    email: "pedro.gomez@email.com",
    registeredAt: "2026-01-13 16:45",
    status: "authorized",
    vehicle: "Moto DEF-789"
  },
  {
    id: "6",
    name: "Miguel Torres",
    email: "miguel.torres@email.com",
    registeredAt: "2026-01-28 10:20",
    status: "rejected"
  },
]

export default function AutorizacionesPage() {
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "authorized" | "rejected">("all")

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterStatus === "all" || user.status === filterStatus

    return matchesSearch && matchesFilter
  })

  const handleAuthorize = (userId: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: "authorized" as const } : user
    ))
    toast({
      title: "Usuario autorizado",
      description: "El conductor ahora puede acceder a la aplicacion movil."
    })
  }

  const handleReject = (userId: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: "rejected" as const } : user
    ))
    toast({
      title: "Acceso rechazado",
      description: "El usuario no podra acceder a la aplicacion."
    })
  }

  const handleRevoke = (userId: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: "pending" as const } : user
    ))
    toast({
      title: "Acceso revocado",
      description: "El usuario ha sido movido a estado pendiente."
    })
  }

  const getStatusBadge = (status: User["status"]) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="gap-1"><Clock className="h-3 w-3" /> Pendiente</Badge>
      case "authorized":
        return <Badge className="gap-1 bg-accent text-accent-foreground"><CheckCircle className="h-3 w-3" /> Autorizado</Badge>
      case "rejected":
        return <Badge variant="destructive" className="gap-1"><XCircle className="h-3 w-3" /> Rechazado</Badge>
    }
  }

  // Stats
  const totalUsers = users.length
  const pendingCount = users.filter(u => u.status === "pending").length
  const authorizedCount = users.filter(u => u.status === "authorized").length
  const rejectedCount = users.filter(u => u.status === "rejected").length

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{totalUsers}</p>
                <p className="text-xs text-muted-foreground">Usuarios Totales</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-chart-3/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-chart-3" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{pendingCount}</p>
                <p className="text-xs text-muted-foreground">Pendientes</p>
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
                <p className="text-2xl font-bold text-foreground">{authorizedCount}</p>
                <p className="text-xs text-muted-foreground">Autorizados</p>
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
                <p className="text-2xl font-bold text-foreground">{rejectedCount}</p>
                <p className="text-xs text-muted-foreground">Rechazados</p>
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
                placeholder="Buscar por nombre o email..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button 
                variant={filterStatus === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("all")}
              >
                Todos
              </Button>
              <Button 
                variant={filterStatus === "pending" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("pending")}
              >
                Pendientes
              </Button>
              <Button 
                variant={filterStatus === "authorized" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("authorized")}
                className={filterStatus === "authorized" ? "bg-accent hover:bg-accent/90" : ""}
              >
                Autorizados
              </Button>
              <Button 
                variant={filterStatus === "rejected" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterStatus("rejected")}
                className={filterStatus === "rejected" ? "bg-destructive hover:bg-destructive/90" : ""}
              >
                Rechazados
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Control de Acceso de Conductores
          </CardTitle>
          <CardDescription>
            Autoriza o rechaza el acceso de los repartidores a la aplicacion movil
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Conductor</TableHead>
                <TableHead className="hidden md:table-cell">Vehiculo</TableHead>
                <TableHead className="hidden sm:table-cell">Registro</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {user.email}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {user.vehicle ? (
                      <span className="text-sm text-foreground">{user.vehicle}</span>
                    ) : (
                      <span className="text-muted-foreground text-sm">Sin asignar</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {user.registeredAt}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(user.status)}
                  </TableCell>
                  <TableCell className="text-right">
                    {user.status === "pending" ? (
                      <div className="flex justify-end gap-2">
                        <Button 
                          size="sm" 
                          className="bg-accent hover:bg-accent/90"
                          onClick={() => handleAuthorize(user.id)}
                        >
                          Autorizar
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button size="sm" variant="destructive">
                              Rechazar
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Rechazar acceso</AlertDialogTitle>
                              <AlertDialogDescription>
                                Esta accion rechazara el acceso de {user.name} a la aplicacion movil. 
                                Podras cambiar su estado posteriormente si es necesario.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancelar</AlertDialogCancel>
                              <AlertDialogAction 
                                className="bg-destructive hover:bg-destructive/90"
                                onClick={() => handleReject(user.id)}
                              >
                                Rechazar
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    ) : (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {user.status === "authorized" && (
                            <DropdownMenuItem 
                              className="text-destructive"
                              onClick={() => handleRevoke(user.id)}
                            >
                              <XCircle className="h-4 w-4 mr-2" />
                              Revocar acceso
                            </DropdownMenuItem>
                          )}
                          {user.status === "rejected" && (
                            <DropdownMenuItem 
                              className="text-accent"
                              onClick={() => handleAuthorize(user.id)}
                            >
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Autorizar ahora
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">No se encontraron usuarios</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <UserPlus className="h-5 w-5 text-primary mt-0.5" />
            <div className="space-y-1">
              <p className="font-medium text-foreground">Flujo de registro</p>
              <p className="text-sm text-muted-foreground">
                Cuando un nuevo repartidor se registra con su correo electronico en la aplicacion movil, 
                su estado inicial es "Pendiente". No podra ver ni iniciar rutas hasta que un administrador 
                le conceda el acceso desde este panel.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
