"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { AlertTriangle, Plus, Camera, MapPin, CheckCircle2, Clock } from "lucide-react"

interface AnomaliesTabProps {
  userRole: "responsable" | "agent"
}

interface Anomaly {
  id: string
  category: string
  title: string
  description: string
  severity: "low" | "normal" | "critical"
  status: "open" | "in-progress" | "resolved"
  reportedBy: string
  date: string
  lastUpdate?: string
  attachments?: number
  escalated?: boolean
}

export function AnomaliesTab({ userRole }: AnomaliesTabProps) {
  const [showDialog, setShowDialog] = useState(false)
  const [formData, setFormData] = useState({
    category: "",
    title: "",
    description: "",
    severity: "normal" as "low" | "normal" | "critical",
  })

  const anomalies: Anomaly[] = [
    {
      id: "1",
      category: "Maintenance",
      title: "Tyrolienne #2 corde usée",
      description: "La corde principale montre des signes d'usure importants. Remplacement urgent nécessaire.",
      severity: "critical",
      status: "in-progress",
      reportedBy: "Koffi (Responsable)",
      date: "29 Nov 14:30",
      lastUpdate: "29 Nov 15:45",
      attachments: 2,
      escalated: true,
    },
    {
      id: "2",
      category: "Qualité",
      title: "Client a glissé zone piscine",
      description: "Client a glissé sur le carrelage mouillé près de la piscine. Pas de blessure grave mais attention.",
      severity: "normal",
      status: "resolved",
      reportedBy: "Marie (Guide)",
      date: "28 Nov 09:00",
      attachments: 3,
    },
    {
      id: "3",
      category: "Infrastructure",
      title: "Feuillage envahissant zone picnic",
      description: "Les arbres près de la zone picnic ont besoin d'être taillés.",
      severity: "low",
      status: "resolved",
      reportedBy: "Jean (Guide)",
      date: "27 Nov 18:00",
    },
  ]

  const handleSubmit = () => {
    console.log("Submitting anomaly:", formData)
    setShowDialog(false)
    setFormData({
      category: "",
      title: "",
      description: "",
      severity: "normal",
    })
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-700 border-red-300"
      case "normal":
        return "bg-orange-100 text-orange-700 border-orange-300"
      case "low":
        return "bg-blue-100 text-blue-700 border-blue-300"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-gray-100 text-gray-700"
      case "in-progress":
        return "bg-orange-100 text-orange-700"
      case "resolved":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return Clock
      case "in-progress":
        return AlertTriangle
      case "resolved":
        return CheckCircle2
      default:
        return Clock
    }
  }

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="pt-2 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Anomalies</h1>
          <p className="text-sm text-gray-500 mt-1">
            {anomalies.filter((a) => a.status !== "resolved").length} active(s)
          </p>
        </div>
        <Button size="sm" onClick={() => setShowDialog(true)} className="bg-[#2B7A0B]">
          <Plus className="h-4 w-4 mr-1" />
          Signaler
        </Button>
      </div>

      {/* Critical Anomalies */}
      {anomalies.filter((a) => a.severity === "critical" && a.status !== "resolved").length > 0 && (
        <Card className="border-red-300 bg-red-50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              <CardTitle className="text-lg text-red-900">Anomalies critiques</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {anomalies
              .filter((a) => a.severity === "critical" && a.status !== "resolved")
              .map((anomaly) => {
                const StatusIcon = getStatusIcon(anomaly.status)
                return (
                  <div key={anomaly.id} className="p-4 bg-white rounded-lg border border-red-200">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs">
                            {anomaly.category}
                          </Badge>
                          <Badge className={getSeverityColor(anomaly.severity)}>Critique</Badge>
                        </div>
                        <h3 className="font-semibold text-gray-900">{anomaly.title}</h3>
                      </div>
                      <Badge className={getStatusColor(anomaly.status)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {anomaly.status === "in-progress" ? "En cours" : "Ouvert"}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-700 mb-3">{anomaly.description}</p>
                    <div className="flex items-center justify-between text-xs">
                      <div className="space-y-1">
                        <p className="text-gray-500">
                          Signalé par {anomaly.reportedBy} • {anomaly.date}
                        </p>
                        {anomaly.lastUpdate && (
                          <p className="text-gray-500">Dernière mise à jour: {anomaly.lastUpdate}</p>
                        )}
                      </div>
                      {anomaly.escalated && <Badge className="bg-red-600 text-white">PDG notifié</Badge>}
                    </div>
                    {anomaly.attachments && anomaly.attachments > 0 && (
                      <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                        <Camera className="h-3 w-3" />
                        <span>{anomaly.attachments} pièce(s) jointe(s)</span>
                      </div>
                    )}
                  </div>
                )
              })}
          </CardContent>
        </Card>
      )}

      {/* All Anomalies */}
      <div className="space-y-3">
        {anomalies.map((anomaly) => {
          if (anomaly.severity === "critical" && anomaly.status !== "resolved") {
            return null // Already shown in critical section
          }

          const StatusIcon = getStatusIcon(anomaly.status)

          return (
            <Card key={anomaly.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">
                        {anomaly.category}
                      </Badge>
                      <Badge className={getSeverityColor(anomaly.severity)}>
                        {anomaly.severity === "critical"
                          ? "Critique"
                          : anomaly.severity === "normal"
                            ? "Normal"
                            : "Faible"}
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm">{anomaly.title}</h3>
                  </div>
                  <Badge className={getStatusColor(anomaly.status)}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {anomaly.status === "open" ? "Ouvert" : anomaly.status === "in-progress" ? "En cours" : "Résolu"}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">{anomaly.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>
                    {anomaly.reportedBy} • {anomaly.date}
                  </span>
                  {anomaly.attachments && anomaly.attachments > 0 && (
                    <div className="flex items-center gap-1">
                      <Camera className="h-3 w-3" />
                      <span>{anomaly.attachments}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Report Anomaly Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Signaler une anomalie</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="category">Catégorie</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger id="category">
                  <SelectValue placeholder="Sélectionner une catégorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="quality">Qualité</SelectItem>
                  <SelectItem value="hr">RH</SelectItem>
                  <SelectItem value="security">Sécurité</SelectItem>
                  <SelectItem value="infrastructure">Infrastructure</SelectItem>
                  <SelectItem value="other">Autre</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Titre</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Résumé court de l'anomalie"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Détails de l'anomalie (minimum 10 caractères)"
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="severity">Gravité</Label>
              <Select
                value={formData.severity}
                onValueChange={(value: any) => setFormData({ ...formData, severity: value })}
              >
                <SelectTrigger id="severity">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Faible - Peut attendre</SelectItem>
                  <SelectItem value="normal">Normal - À traiter bientôt</SelectItem>
                  <SelectItem value="critical">Critique - Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Preuves (optionnel)</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" size="sm" type="button">
                  <Camera className="h-4 w-4 mr-1" />
                  Photos
                </Button>
                <Button variant="outline" size="sm" type="button">
                  <Camera className="h-4 w-4 mr-1" />
                  Vidéo
                </Button>
                <Button variant="outline" size="sm" type="button">
                  <MapPin className="h-4 w-4 mr-1" />
                  GPS
                </Button>
              </div>
            </div>

            {formData.severity === "critical" && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 shrink-0" />
                <div className="text-xs text-red-700">
                  <p className="font-medium">Escalade automatique :</p>
                  <p className="mt-1">
                    Le PDG sera notifié immédiatement par SMS et email. L'équipe recevra également une alerte.
                  </p>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!formData.category || !formData.title || formData.description.length < 10}
              className="bg-[#2B7A0B]"
            >
              Envoyer le signalement
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
