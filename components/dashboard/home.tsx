"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Calendar, TrendingUp, AlertCircle, QrCode, Clock, CheckCircle2 } from "lucide-react"
import type { TabType } from "@/app/dashboard/page"

interface DashboardHomeProps {
  userRole: "responsable" | "agent"
  onNavigate: (tab: TabType) => void
}

export function DashboardHome({ userRole, onNavigate }: DashboardHomeProps) {
  const today = new Date().toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-primary via-primary/90 to-secondary rounded-2xl p-6 text-primary-foreground shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-3xl font-bold">Bonjour, Koffi!</h1>
          <Badge className="bg-white/20 text-white border-white/30 font-semibold">
            {userRole === "responsable" ? "Responsable" : "Agent"}
          </Badge>
        </div>
        <p className="text-primary-foreground/90 text-base capitalize font-medium">{today}</p>
        <p className="text-primary-foreground/90 text-base mt-1">Site d'Abidjan Nord</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="border-0 shadow-md">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <Users className="h-6 w-6 text-primary" />
              <TrendingUp className="h-5 w-5 text-success" />
            </div>
            <p className="text-3xl font-bold text-foreground">45</p>
            <p className="text-sm text-muted-foreground mt-1">Visiteurs aujourd'hui</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <Calendar className="h-6 w-6 text-accent" />
              <Badge variant="outline" className="text-xs px-2.5 py-0.5 h-6 border-primary/30">
                75%
              </Badge>
            </div>
            <p className="text-3xl font-bold text-foreground">9/12</p>
            <p className="text-sm text-muted-foreground mt-1">Créneaux réservés</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-md">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold">Réservations du jour</CardTitle>
            <Badge className="bg-primary/10 text-primary font-semibold px-3 py-1">9 actives</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* Upcoming reservation */}
          <div className="flex items-start gap-3 p-4 bg-warning/10 border-2 border-warning/30 rounded-xl">
            <Clock className="h-6 w-6 text-warning mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-foreground">10:30 - Marie Martin</p>
                <Badge className="bg-warning/20 text-warning font-medium text-xs border-0">À venir</Badge>
              </div>
              <p className="text-sm text-muted-foreground">2 pax • Canoé</p>
              <p className="text-sm text-warning/90 mt-2 font-medium">BINI-ABC456 • Non scanné</p>
            </div>
          </div>

          {/* Confirmed reservation */}
          <div className="flex items-start gap-3 p-4 bg-success/10 border-2 border-success/30 rounded-xl">
            <CheckCircle2 className="h-6 w-6 text-success mt-0.5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-foreground">09:00 - Laurent Durand</p>
                <Badge className="bg-success/20 text-success font-medium text-xs border-0">Confirmé</Badge>
              </div>
              <p className="text-sm text-muted-foreground">4 pax • Tyrolienne, Baignade</p>
              <p className="text-sm text-success/90 mt-2 font-medium">BINI-XYZ123 • Scanné à 08:58</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-md">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold">Actions rapides</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => onNavigate("scanner")}
            className="h-24 flex-col gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-md active:scale-95 transition-transform"
          >
            <QrCode className="h-7 w-7" />
            <span className="text-base font-semibold">Scanner QR</span>
          </Button>
          <Button
            onClick={() => onNavigate("anomalies")}
            variant="outline"
            className="h-24 flex-col gap-2 border-2 border-primary text-primary hover:bg-primary/10 shadow-md active:scale-95 transition-transform"
          >
            <AlertCircle className="h-7 w-7" />
            <span className="text-base font-semibold">Signaler</span>
          </Button>
        </CardContent>
      </Card>

      <Card className="border-2 border-warning/40 bg-warning/5 shadow-md">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-6 w-6 text-warning" />
            <CardTitle className="text-xl text-warning font-bold">Alerte active</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-base font-semibold text-foreground">Tyrolienne #2 en maintenance</p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Rediriger clients vers Tyrolienne #1. Proposer rabais 15% si demande.
            </p>
            <p className="text-sm text-warning/90 font-medium">Validé par: Koffi • À accuser réception avant 14h45</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
