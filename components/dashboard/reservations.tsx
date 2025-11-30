"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Phone, CheckCircle2, Clock, XCircle, AlertTriangle, Edit, User } from "lucide-react"

interface ReservationsTabProps {
  userRole: "responsable" | "agent"
}

interface Reservation {
  id: string
  time: string
  reference: string
  name: string
  phone: string
  email: string
  guests: number
  activities: string[]
  status: "confirmed" | "pending" | "alert" | "cancelled"
  paid: boolean
  amount: number
  scanned: boolean
  scannedAt?: string
  alert?: string
  notes?: string
}

export function ReservationsTab({ userRole }: ReservationsTabProps) {
  const [filter, setFilter] = useState<"all" | "confirmed" | "pending" | "alert">("all")
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null)
  const [showDetailDialog, setShowDetailDialog] = useState(false)
  const [showCancelDialog, setShowCancelDialog] = useState(false)
  const [cancelReason, setCancelReason] = useState("")

  const reservations: Reservation[] = [
    {
      id: "1",
      time: "09:00",
      reference: "BINI-XYZ123",
      name: "Laurent Durand",
      phone: "+225 07 12 34 56 78",
      email: "laurent.durand@email.com",
      guests: 4,
      activities: ["Tyrolienne", "Baignade"],
      status: "confirmed",
      paid: true,
      amount: 80000,
      scanned: true,
      scannedAt: "08:58",
    },
    {
      id: "2",
      time: "10:30",
      reference: "BINI-ABC456",
      name: "Marie Martin",
      phone: "+225 07 98 76 54 32",
      email: "marie.martin@email.com",
      guests: 2,
      activities: ["Canoé"],
      status: "pending",
      paid: false,
      amount: 30000,
      scanned: false,
    },
    {
      id: "3",
      time: "14:00",
      reference: "BINI-DEF789",
      name: "Jean Dupont",
      phone: "+225 07 11 22 33 44",
      email: "jean.dupont@email.com",
      guests: 6,
      activities: ["Tyrolienne", "Tyrolienne", "Tyrolienne"],
      status: "alert",
      paid: true,
      amount: 120000,
      scanned: false,
      alert: "1.5x capacité normale - Réduire à 4 personnes recommandé",
    },
    {
      id: "4",
      time: "11:30",
      reference: "BINI-GHI012",
      name: "Fatou Koné",
      phone: "+225 07 55 66 77 88",
      email: "fatou.kone@email.com",
      guests: 3,
      activities: ["Baignade", "Pique-nique"],
      status: "confirmed",
      paid: true,
      amount: 45000,
      scanned: false,
    },
  ]

  const filteredReservations = reservations.filter((r) => {
    if (filter === "all") return true
    return r.status === filter
  })

  const handleViewDetails = (reservation: Reservation) => {
    setSelectedReservation(reservation)
    setShowDetailDialog(true)
  }

  const handleCancelReservation = () => {
    console.log("Cancelling reservation:", selectedReservation?.id, cancelReason)
    setShowCancelDialog(false)
    setShowDetailDialog(false)
    setCancelReason("")
  }

  const handleCall = (phone: string) => {
    window.location.href = `tel:${phone}`
  }

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="pt-2">
        <h1 className="text-2xl font-bold text-gray-900">Réservations</h1>
        <p className="text-sm text-gray-500 mt-1">
          Aujourd'hui, {new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      {/* Stats Bar */}
      <Card className="bg-gradient-to-r from-[#2B7A0B] to-[#3D9615] text-white border-0">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-xs mb-1">Occupation</p>
              <p className="text-2xl font-bold">75%</p>
            </div>
            <div className="text-right">
              <p className="text-white/80 text-xs mb-1">Créneaux</p>
              <p className="text-2xl font-bold">9/12</p>
            </div>
            <div className="text-right">
              <p className="text-white/80 text-xs mb-1">Visiteurs</p>
              <p className="text-2xl font-bold">45</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <Button
          size="sm"
          onClick={() => setFilter("all")}
          className={filter === "all" ? "bg-[#2B7A0B] text-white" : "bg-white text-gray-700 border"}
        >
          Tous ({reservations.length})
        </Button>
        <Button
          size="sm"
          onClick={() => setFilter("confirmed")}
          className={filter === "confirmed" ? "bg-[#2B7A0B] text-white" : "bg-white text-gray-700 border"}
        >
          Confirmés ({reservations.filter((r) => r.status === "confirmed").length})
        </Button>
        <Button
          size="sm"
          onClick={() => setFilter("pending")}
          className={filter === "pending" ? "bg-[#2B7A0B] text-white" : "bg-white text-gray-700 border"}
        >
          En attente ({reservations.filter((r) => r.status === "pending").length})
        </Button>
        <Button
          size="sm"
          onClick={() => setFilter("alert")}
          className={filter === "alert" ? "bg-[#2B7A0B] text-white" : "bg-white text-gray-700 border"}
        >
          Alertes ({reservations.filter((r) => r.status === "alert").length})
        </Button>
      </div>

      {/* Reservations List */}
      <div className="space-y-3">
        {filteredReservations.map((reservation) => (
          <Card
            key={reservation.id}
            className={
              reservation.status === "alert"
                ? "border-orange-300 bg-orange-50"
                : reservation.scanned
                  ? "border-green-300 bg-green-50"
                  : ""
            }
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1">
                  {reservation.scanned ? (
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    </div>
                  ) : reservation.status === "alert" ? (
                    <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
                      <AlertTriangle className="h-5 w-5 text-orange-600" />
                    </div>
                  ) : reservation.status === "pending" ? (
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-gray-600" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                      <Calendar className="h-5 w-5 text-blue-600" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900">{reservation.time}</span>
                      <span className="text-gray-400">•</span>
                      <span className="font-semibold text-gray-900">{reservation.name}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {reservation.guests} pax • {reservation.activities.join(", ")}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={
                          reservation.scanned ? "default" : reservation.status === "alert" ? "destructive" : "secondary"
                        }
                        className={
                          reservation.scanned
                            ? "bg-green-100 text-green-700"
                            : reservation.status === "alert"
                              ? "bg-orange-100 text-orange-700"
                              : "bg-gray-100 text-gray-700"
                        }
                      >
                        {reservation.scanned
                          ? `Scanné à ${reservation.scannedAt}`
                          : reservation.status === "alert"
                            ? "Alerte"
                            : reservation.status === "pending"
                              ? "En attente"
                              : "Confirmé"}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={
                          reservation.paid
                            ? "border-green-300 text-green-700 bg-green-50"
                            : "border-orange-300 text-orange-700 bg-orange-50"
                        }
                      >
                        {reservation.paid ? "Payé" : "Non payé"}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {reservation.amount.toLocaleString()} CFA
                      </Badge>
                    </div>
                    {reservation.alert && (
                      <p className="text-xs text-orange-600 mt-2 font-medium">⚠ {reservation.alert}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">{reservation.reference}</p>
                  </div>
                </div>
              </div>

              {userRole === "responsable" && (
                <div className="flex gap-2 pt-3 border-t">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => handleViewDetails(reservation)}
                  >
                    Détails
                  </Button>
                  {!reservation.paid && (
                    <Button
                      size="sm"
                      className="flex-1 bg-[#FF9F1C] hover:bg-[#E68A0A] text-white"
                      onClick={() => handleCall(reservation.phone)}
                    >
                      <Phone className="h-3 w-3 mr-1" />
                      Appeler
                    </Button>
                  )}
                  {reservation.status === "alert" && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-red-300 text-red-700 hover:bg-red-50 bg-transparent"
                      onClick={() => {
                        setSelectedReservation(reservation)
                        setShowCancelDialog(true)
                      }}
                    >
                      <XCircle className="h-3 w-3 mr-1" />
                      Refuser
                    </Button>
                  )}
                </div>
              )}

              {userRole === "agent" && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full mt-3 bg-transparent"
                  onClick={() => handleViewDetails(reservation)}
                >
                  Voir détails
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Reservation Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Détails de la réservation</DialogTitle>
            <DialogDescription>{selectedReservation?.reference}</DialogDescription>
          </DialogHeader>

          {selectedReservation && (
            <div className="space-y-4 py-4">
              {/* Client Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2B7A0B] to-[#76C043] rounded-full flex items-center justify-center text-white font-bold">
                    {selectedReservation.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{selectedReservation.name}</p>
                    <p className="text-sm text-gray-500">{selectedReservation.guests} personnes</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <a href={`tel:${selectedReservation.phone}`} className="text-[#2B7A0B] hover:underline">
                      {selectedReservation.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">{selectedReservation.email}</span>
                  </div>
                </div>
              </div>

              {/* Reservation Details */}
              <div className="space-y-3 pt-4 border-t">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Heure</span>
                  <span className="font-semibold text-gray-900">{selectedReservation.time}</span>
                </div>
                <div className="flex items-start justify-between">
                  <span className="text-sm text-gray-500">Activités</span>
                  <div className="flex flex-wrap gap-1 justify-end max-w-[60%]">
                    {selectedReservation.activities.map((activity, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-[#2B7A0B]/10 text-[#2B7A0B]">
                        {activity}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Montant</span>
                  <span className="font-semibold text-gray-900">{selectedReservation.amount.toLocaleString()} CFA</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Statut paiement</span>
                  <Badge
                    variant="outline"
                    className={
                      selectedReservation.paid
                        ? "border-green-300 text-green-700 bg-green-50"
                        : "border-orange-300 text-orange-700 bg-orange-50"
                    }
                  >
                    {selectedReservation.paid ? "Payé" : "Non payé"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Statut</span>
                  <Badge
                    className={
                      selectedReservation.scanned
                        ? "bg-green-100 text-green-700"
                        : selectedReservation.status === "alert"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-gray-100 text-gray-700"
                    }
                  >
                    {selectedReservation.scanned
                      ? "Scanné"
                      : selectedReservation.status === "confirmed"
                        ? "Confirmé"
                        : selectedReservation.status === "pending"
                          ? "En attente"
                          : "Alerte"}
                  </Badge>
                </div>
              </div>

              {selectedReservation.alert && (
                <div className="flex items-start gap-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                  <AlertTriangle className="h-4 w-4 text-orange-600 mt-0.5 shrink-0" />
                  <p className="text-xs text-orange-700">{selectedReservation.alert}</p>
                </div>
              )}
            </div>
          )}

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowDetailDialog(false)} className="w-full sm:w-auto">
              Fermer
            </Button>
            {userRole === "responsable" && selectedReservation && (
              <>
                <Button variant="outline" className="w-full sm:w-auto border-[#2B7A0B] text-[#2B7A0B] bg-transparent">
                  <Edit className="h-4 w-4 mr-2" />
                  Modifier
                </Button>
                {!selectedReservation.paid && (
                  <Button
                    className="w-full sm:w-auto bg-[#FF9F1C] hover:bg-[#E68A0A]"
                    onClick={() => handleCall(selectedReservation.phone)}
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Appeler
                  </Button>
                )}
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Dialog */}
      <Dialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Annuler la réservation</DialogTitle>
            <DialogDescription>
              {selectedReservation?.reference} - {selectedReservation?.name}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="cancel-reason">Raison de l'annulation</Label>
              <Select value={cancelReason} onValueChange={setCancelReason}>
                <SelectTrigger id="cancel-reason">
                  <SelectValue placeholder="Sélectionner une raison" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="capacity">Capacité dépassée</SelectItem>
                  <SelectItem value="weather">Conditions météo</SelectItem>
                  <SelectItem value="maintenance">Maintenance urgente</SelectItem>
                  <SelectItem value="payment">Problème de paiement</SelectItem>
                  <SelectItem value="client">Demande du client</SelectItem>
                  <SelectItem value="other">Autre</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 shrink-0" />
              <div className="text-xs text-red-700">
                <p className="font-medium">Attention :</p>
                <p className="mt-1">Le client sera notifié par SMS et email. Cette action est irréversible.</p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCancelDialog(false)}>
              Annuler
            </Button>
            <Button onClick={handleCancelReservation} disabled={!cancelReason} className="bg-red-600 hover:bg-red-700">
              Confirmer l'annulation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
