"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, Camera, CheckCircle, Package, UserX, CheckCircle2, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { toast } from "@/hooks/use-toast"
import { useRouter, useParams } from "next/navigation"
import use from "react-use" // Added import for use

// Datos sincronizados con la pantalla de ruta
const MOCK_DELIVERY_DETAILS: Record<string, { customer: string; weight: string; address: string; items: { name: string; qty: number; sku: string }[] }> = {
  "1": {
    customer: "Apartamento 402",
    address: "Calle 120 #15-42, Usaquen",
    weight: "12kg",
    items: [
      { name: "Alimento Premium Perro Adulto", qty: 1, sku: "ALIM-001" },
      { name: "Pack de Snacks Dentales (x12)", qty: 1, sku: "SNAC-099" }
    ]
  },
  "2": {
    customer: "Bodega Norte",
    address: "Carrera 7 #116-50, Usaquen",
    weight: "25kg",
    items: [
      { name: "Arena para Gato Absorbente 10kg", qty: 2, sku: "AREN-042" },
      { name: "Rascador Multiusos Madera", qty: 1, sku: "ACC-500" },
      { name: "Comedero Automatico Wi-Fi", qty: 1, sku: "TECH-101" }
    ]
  },
  "3": {
    customer: "Tienda Express",
    address: "Calle 127 #20-15, Local 3, Usaquen",
    weight: "8kg",
    items: [
      { name: "Juguete Mordedor Goma Dura", qty: 5, sku: "JUG-331" },
      { name: "Shampoo Neutro Mascota 500ml", qty: 3, sku: "ASEO-222" }
    ]
  },
  "4": {
    customer: "Recepcion Principal",
    address: "Av. 19 #134-20, Conjunto Parques, Usaquen",
    weight: "30kg",
    items: [
      { name: "Alimento Cachorro Raza Grande 15kg", qty: 2, sku: "ALIM-555" }
    ]
  }
}

export default function DeliveryCompletionPage() {
  const params = useParams<{ id: string }>()
  const resolvedParams = params; // Declared resolvedParams variable
  const [photo1, setPhoto1] = useState(false)
  const [photo2, setPhoto2] = useState(false)
  const [status, setStatus] = useState<"delivered" | "not_delivered">("delivered")
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const deliveryData = useMemo(() => {
    return MOCK_DELIVERY_DETAILS[params.id] || MOCK_DELIVERY_DETAILS["1"]
  }, [params.id])

  const handleComplete = () => {
    if (!photo1 || !photo2) {
      toast({
        title: "Evidencia insuficiente",
        description: "Por favor, capture ambas fotos de evidencia antes de finalizar.",
        variant: "destructive"
      })
      return
    }

    setIsSubmitting(true)
    setTimeout(() => {
      const statusText = status === "delivered" ? "Entregado" : "No Entregado (Ausente)"
      toast({
        title: "Registro de Entrega Guardado",
        description: `El pedido para ${deliveryData.customer} ha sido marcado como ${statusText}.`
      })
      router.push("/mobile/ruta")
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto shadow-2xl">
      <header className="p-4 flex items-center gap-4 bg-card border-b sticky top-0 z-10">
        <Link href="/mobile/ruta">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="font-bold text-lg text-foreground">Finalizar Entrega</h1>
          <p className="text-xs text-muted-foreground font-mono uppercase tracking-tighter">
            Pedido: PET-00{params.id}
          </p>
        </div>
      </header>

      <main className="flex-1 p-4 space-y-4 overflow-y-auto">
        {/* Seccion de Productos Sincronizados */}
        <Card className="border-none shadow-sm overflow-hidden bg-card">
          <CardHeader className="bg-primary/5 py-3">
            <div className="flex justify-between items-center">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <ShoppingBag className="h-4 w-4 text-primary" />
                Suministros ({deliveryData.weight})
              </CardTitle>
              <span className="text-[10px] font-bold text-muted-foreground">{deliveryData.customer}</span>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {deliveryData.items.map((product, idx) => (
                <div key={idx} className="p-3 flex justify-between items-center">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-foreground">{product.name}</p>
                    <p className="text-[10px] text-muted-foreground font-mono">{product.sku}</p>
                  </div>
                  <div className="bg-secondary px-2.5 py-1 rounded text-xs font-bold text-secondary-foreground">
                    x{product.qty}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Estado de la Entrega */}
        <Card className="border-none shadow-sm overflow-hidden bg-card">
          <CardHeader className="bg-primary/5 py-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" />
              Estado de la Gestion
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <RadioGroup
              defaultValue="delivered"
              onValueChange={(value) => setStatus(value as "delivered" | "not_delivered")}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem value="delivered" id="delivered" className="peer sr-only" />
                <Label
                  htmlFor="delivered"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent/10 hover:text-accent-foreground peer-data-[state=checked]:border-accent [&:has([data-state=checked])]:border-accent transition-all cursor-pointer"
                >
                  <CheckCircle2 className="mb-3 h-6 w-6 text-accent" />
                  <span className="text-xs font-bold uppercase text-foreground">Entregado</span>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="not_delivered" id="not_delivered" className="peer sr-only" />
                <Label
                  htmlFor="not_delivered"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-destructive/10 hover:text-destructive peer-data-[state=checked]:border-destructive [&:has([data-state=checked])]:border-destructive transition-all cursor-pointer"
                >
                  <UserX className="mb-3 h-6 w-6 text-destructive" />
                  <span className="text-xs font-bold uppercase text-foreground">Ausente</span>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Fotos de Evidencia */}
        <Card className="border-none shadow-sm overflow-hidden bg-card">
          <CardHeader className="bg-primary/5 py-3">
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              <Camera className="h-4 w-4 text-primary" />
              Evidencia Fotografica
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className={`h-32 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-colors duration-300 cursor-pointer ${photo1 ? "bg-accent/10 border-accent" : "bg-muted/50 border-muted-foreground/20 hover:border-muted-foreground/40"}`}
                onClick={() => setPhoto1(true)}
              >
                {photo1 ? (
                  <CheckCircle className="h-6 w-6 text-accent" />
                ) : (
                  <>
                    <Camera className="h-6 w-6 text-muted-foreground opacity-30" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">Foto Paquete</span>
                  </>
                )}
              </button>
              <button
                type="button"
                className={`h-32 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-colors duration-300 cursor-pointer ${photo2 ? "bg-accent/10 border-accent" : "bg-muted/50 border-muted-foreground/20 hover:border-muted-foreground/40"}`}
                onClick={() => setPhoto2(true)}
              >
                {photo2 ? (
                  <CheckCircle className="h-6 w-6 text-accent" />
                ) : (
                  <>
                    <Camera className="h-6 w-6 text-muted-foreground opacity-30" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">Foto Fachada</span>
                  </>
                )}
              </button>
            </div>
            <div className="space-y-3 pt-2">
              <Label className="text-xs font-black text-muted-foreground uppercase tracking-widest">
                Observaciones de Entrega
              </Label>
              <Textarea
                placeholder={status === "delivered" ? "Notas sobre el lugar de entrega..." : "Detalle por que no se pudo entregar (ej. porteria cerrada)..."}
                className="min-h-[80px] bg-muted/20 border-none resize-none focus:ring-1 focus:ring-primary/20"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="p-4 bg-card border-t sticky bottom-0">
        <Button
          className={`w-full h-14 text-lg font-bold shadow-xl rounded-xl transition-all active:scale-95 disabled:opacity-50 ${status === "delivered" ? "bg-primary hover:bg-primary/90" : "bg-destructive hover:bg-destructive/90"}`}
          onClick={handleComplete}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sincronizando..." : "Confirmar Gestion"}
        </Button>
      </footer>
    </div>
  )
}
