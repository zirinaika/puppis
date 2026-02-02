import React from "react"
import type { Metadata, Viewport } from "next"

export const metadata: Metadata = {
  title: "Pet Logistics - Terminal Repartidor",
  description: "App movil para conductores de campo",
}

export const viewport: Viewport = {
  themeColor: "#1e3a5f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function MobileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      {children}
    </div>
  )
}
