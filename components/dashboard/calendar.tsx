"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronLeft, ChevronRight, X, AlertCircle } from "lucide-react"

interface CalendarTabProps {
  userRole: "responsable" | "agent"
}

interface DayStatus {
  date: Date
  status: "available" | "unavailable" | "partial"
  occupation?: number
  reason?: string
}

export function CalendarTab({ userRole }: CalendarTabProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [showDialog, setShowDialog] = useState(false)
  const [reason, setReason] = useState("")
  const [reasonType, setReasonType] = useState<string>("")

  // Mock data - would come from API
  const unavailableDates: DayStatus[] = [
    {
      date: new Date(2025, 11, 15),
      status: "unavailable",
      reason: "Maintenance programmée - Tyrolienne principale",
    },
    {
      date: new Date(2025, 11, 25),
      status: "unavailable",
      reason: "Événement privé - Réservation entreprise",
    },
    {
      date: new Date(2025, 11, 10),
      status: "partial",
      occupation: 45,
      reason: "Partiellement disponible",
    },
  ]

  const getDayStatus = (date: Date): DayStatus => {
    const found = unavailableDates.find(
      (d) =>
        d.date.getDate() === date.getDate() &&
        d.date.getMonth() === date.getMonth() &&
        d.date.getFullYear() === date.getFullYear(),
    )
    if (found) return found

    // Random occupation for demo
    const occupation = Math.floor(Math.random() * 100)
    return { date, status: "available", occupation }
  }

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days: (Date | null)[] = []

    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    // Add days of month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }

    return days
  }

  const handleDateClick = (date: Date) => {
    if (userRole === "responsable") {
      setSelectedDate(date)
      const status = getDayStatus(date)
      if (status.status === "unavailable") {
        setReason(status.reason || "")
      } else {
        setReason("")
      }
      setShowDialog(true)
    }
  }

  const handleMarkUnavailable = () => {
    // Would sync to API here
    console.log("Marking unavailable:", selectedDate, reasonType, reason)
    setShowDialog(false)
    setReason("")
    setReasonType("")
  }

  const days = getDaysInMonth(currentMonth)
  const monthName = currentMonth.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="pt-2">
        <h1 className="text-2xl font-bold text-gray-900">Calendrier</h1>
        <p className="text-sm text-gray-500 mt-1">Gérer les dates indisponibles</p>
      </div>

      {/* Month Navigation */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <h2 className="text-lg font-semibold capitalize">{monthName}</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Day headers */}
            {["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"].map((day) => (
              <div key={day} className="text-center text-xs font-medium text-gray-500 pb-2">
                {day}
              </div>
            ))}

            {/* Calendar days */}
            {days.map((day, index) => {
              if (!day) {
                return <div key={`empty-${index}`} className="aspect-square" />
              }

              const status = getDayStatus(day)
              const isToday = day.toDateString() === new Date().toDateString()

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => handleDateClick(day)}
                  disabled={userRole === "agent"}
                  className={`
                    aspect-square rounded-lg text-sm font-medium transition-all
                    ${
                      status.status === "unavailable"
                        ? "bg-red-100 text-red-700 border-2 border-red-300"
                        : status.status === "partial"
                          ? "bg-orange-100 text-orange-700 border-2 border-orange-300"
                          : "bg-green-50 text-green-700 border border-green-200 hover:bg-green-100"
                    }
                    ${isToday ? "ring-2 ring-[#2B7A0B] ring-offset-2" : ""}
                    ${userRole === "agent" ? "cursor-default" : "cursor-pointer"}
                  `}
                >
                  <div className="flex flex-col items-center justify-center h-full">
                    <span>{day.getDate()}</span>
                    {status.occupation !== undefined && status.status === "available" && (
                      <span className="text-[10px] text-gray-500">{status.occupation}%</span>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mt-4 pt-4 border-t text-xs">
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-green-100 border border-green-200 rounded"></div>
              <span className="text-gray-600">Disponible</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-orange-100 border-2 border-orange-300 rounded"></div>
              <span className="text-gray-600">Partiel</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 bg-red-100 border-2 border-red-300 rounded"></div>
              <span className="text-gray-600">Indisponible</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Unavailable Dates List */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Dates indisponibles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {unavailableDates
            .filter((d) => d.status === "unavailable")
            .map((day) => (
              <div
                key={day.date.toISOString()}
                className="flex items-start justify-between p-3 bg-red-50 border border-red-200 rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-sm">
                    {day.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">{day.reason}</p>
                </div>
                {userRole === "responsable" && (
                  <Button variant="ghost" size="icon" className="shrink-0 h-8 w-8">
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
        </CardContent>
      </Card>

      {/* Dialog for marking dates unavailable */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Marquer comme indisponible</DialogTitle>
            <DialogDescription>
              {selectedDate?.toLocaleDateString("fr-FR", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="reason-type">Raison</Label>
              <Select value={reasonType} onValueChange={setReasonType}>
                <SelectTrigger id="reason-type">
                  <SelectValue placeholder="Sélectionner une raison" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="maintenance">Maintenance programmée</SelectItem>
                  <SelectItem value="private">Événement privé</SelectItem>
                  <SelectItem value="admin">Fermeture administrative</SelectItem>
                  <SelectItem value="weather">Conditions météo</SelectItem>
                  <SelectItem value="other">Autre</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason-detail">Détails (optionnel)</Label>
              <Textarea
                id="reason-detail"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Détails supplémentaires..."
                rows={3}
              />
            </div>

            <div className="flex items-start gap-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <AlertCircle className="h-4 w-4 text-orange-600 mt-0.5 shrink-0" />
              <div className="text-xs text-orange-700">
                <p className="font-medium">Impact :</p>
                <ul className="list-disc list-inside mt-1 space-y-0.5">
                  <li>Aucune nouvelle réservation possible</li>
                  <li>Clients verront la date grisée</li>
                  <li>Alertes équipe automatiques</li>
                </ul>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Annuler
            </Button>
            <Button onClick={handleMarkUnavailable} disabled={!reasonType} className="bg-red-600 hover:bg-red-700">
              Marquer indisponible
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
