"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, Users, Edit, Cloud, Wrench, Plus, Sparkles, AlertCircle, Save } from "lucide-react"

interface SiteTabProps {
  userRole: "responsable" | "agent"
}

interface ActivityProposal {
  id: string
  name: string
  description: string
  duration: number
  price: number
  capacity: number
  difficulty: "easy" | "medium" | "hard"
  equipment: string[]
  status: "pending" | "approved" | "rejected"
  submittedBy: string
  submittedAt: string
  feedback?: string
}

export function SiteTab({ userRole }: SiteTabProps) {
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [siteData, setSiteData] = useState({
    name: "Site d'Abidjan Nord",
    address: "Route de Bingerville, Abidjan Nord\nCôte d'Ivoire",
    phone: "+225 07 XX XX XX XX",
    email: "abidjan.nord@domainebini.com",
    capacity: "12",
    openingHours: {
      weekday: "08:00 - 18:00",
      weekend: "09:00 - 19:00",
    },
  })

  const [showProposalDialog, setShowProposalDialog] = useState(false)
  const [proposalForm, setProposalForm] = useState({
    name: "",
    description: "",
    duration: "",
    price: "",
    capacity: "",
    difficulty: "medium" as "easy" | "medium" | "hard",
    equipment: "",
  })

  const handleSaveSiteChanges = () => {
    console.log("[v0] Saving site changes:", siteData)
    setShowEditDialog(false)
    // In production, this would make an API call to update the database
  }

  const handleSubmitProposal = () => {
    console.log("[v0] Submitting proposal:", proposalForm)
    setShowProposalDialog(false)
    setProposalForm({
      name: "",
      description: "",
      duration: "",
      price: "",
      capacity: "",
      difficulty: "medium",
      equipment: "",
    })
  }

  return (
    <div className="p-4 space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{siteData.name}</h1>
          <p className="text-base text-muted-foreground mt-2">Domaine Bini</p>
        </div>
        {userRole === "responsable" && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowEditDialog(true)}
            className="border-2 border-primary text-primary hover:bg-primary/10 font-semibold bg-transparent"
          >
            <Edit className="h-4 w-4 mr-2" />
            Éditer
          </Button>
        )}
      </div>

      <div className="relative h-48 bg-gradient-to-br from-[#2B7A0B] to-[#76C043] rounded-2xl overflow-hidden">
        <img
          src="/outdoor-nature-activity-site-with-trees-and-lake.jpg"
          alt="Site"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h2 className="text-xl font-bold">Site d'Abidjan Nord</h2>
          <p className="text-sm text-white/90">Domaine Bini</p>
        </div>
      </div>

      <Card className="bg-gradient-to-br from-primary via-primary/95 to-secondary text-primary-foreground border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="h-6 w-6" />
              <span className="font-bold text-lg">Occupation actuelle</span>
            </div>
            <Badge className="bg-white/20 text-white border-white/30 font-semibold">Aujourd'hui</Badge>
          </div>
          <div className="space-y-3">
            <div className="flex items-end gap-3">
              <span className="text-5xl font-bold">75%</span>
              <span className="text-primary-foreground/90 mb-3 text-lg font-medium">
                9/{siteData.capacity} créneaux
              </span>
            </div>
            <div className="h-4 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full shadow-lg transition-all duration-500"
                style={{ width: "75%" }}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Informations de contact</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Adresse</p>
              <p className="text-sm text-muted-foreground whitespace-pre-line">{siteData.address}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Téléphone</p>
              <p className="text-sm text-muted-foreground">{siteData.phone}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Email</p>
              <p className="text-sm text-muted-foreground">{siteData.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Horaires d'ouverture</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-sm text-muted-foreground">Lundi - Vendredi</span>
            <span className="text-sm font-semibold text-foreground">{siteData.openingHours.weekday}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <span className="text-sm text-muted-foreground">Samedi - Dimanche</span>
            <span className="text-sm font-semibold text-foreground">{siteData.openingHours.weekend}</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-success/10 border border-success/20 rounded-lg">
            <Clock className="h-4 w-4 text-success" />
            <span className="text-sm text-success font-medium">Ouvert maintenant</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Cloud className="h-4 w-4 text-blue-500" />
              <span className="text-xs text-gray-500">Météo</span>
            </div>
            <p className="text-xl font-bold text-gray-900">28°C</p>
            <p className="text-xs text-gray-500">Ensoleillé</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Wrench className="h-4 w-4 text-orange-500" />
              <span className="text-xs text-gray-500">Maintenance</span>
            </div>
            <p className="text-xl font-bold text-gray-900">1</p>
            <p className="text-xs text-gray-500">En cours</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">État des équipements</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { name: "Tyrolienne #1", status: "Opérationnelle", color: "green" },
            { name: "Tyrolienne #2", status: "Maintenance", color: "orange" },
            { name: "Zone Baignade", status: "Opérationnelle", color: "green" },
            { name: "Canoé (8 unités)", status: "Opérationnelle", color: "green" },
          ].map((equipment) => (
            <div key={equipment.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-sm font-medium text-gray-900">{equipment.name}</span>
              <Badge
                variant={equipment.color === "green" ? "default" : "secondary"}
                className={
                  equipment.color === "green" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                }
              >
                {equipment.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {userRole === "responsable" && (
        <Card className="border-[#FF9F1C]/30">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#FF9F1C]" />
                <CardTitle className="text-lg">Nouvelles activités</CardTitle>
              </div>
              <Button size="sm" onClick={() => setShowProposalDialog(true)} className="bg-[#FF9F1C] hover:bg-[#E68A0A]">
                <Plus className="h-4 w-4 mr-1" />
                Proposer
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              {
                id: "1",
                name: "Parcours VTT tout-terrain",
                description: "Circuit de 5km à travers la forêt avec différents niveaux de difficulté",
                duration: 90,
                price: 15000,
                capacity: 8,
                difficulty: "medium",
                equipment: ["VTT", "Casques", "Protections"],
                status: "pending",
                submittedBy: "Koffi KONE",
                submittedAt: "28 Nov 2025",
              },
              {
                id: "2",
                name: "Yoga matinal en plein air",
                description: "Session de yoga au lever du soleil face au lac",
                duration: 60,
                price: 8000,
                capacity: 15,
                difficulty: "easy",
                equipment: ["Tapis de yoga"],
                status: "approved",
                submittedBy: "Marie Assemian",
                submittedAt: "20 Nov 2025",
              },
            ].map((proposal) => (
              <div
                key={proposal.id}
                className={`p-4 rounded-lg border ${
                  proposal.status === "approved"
                    ? "bg-green-50 border-green-200"
                    : proposal.status === "rejected"
                      ? "bg-red-50 border-red-200"
                      : "bg-orange-50 border-orange-200"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 text-sm">{proposal.name}</h4>
                  <Badge
                    className={
                      proposal.status === "approved"
                        ? "bg-green-100 text-green-700"
                        : proposal.status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-orange-100 text-orange-700"
                    }
                  >
                    {proposal.status === "approved"
                      ? "Approuvé"
                      : proposal.status === "rejected"
                        ? "Rejeté"
                        : "En attente"}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 mb-3">{proposal.description}</p>
                <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                  <span>⏱ {proposal.duration} min</span>
                  <span>• {proposal.price.toLocaleString()} CFA</span>
                  <span>• {proposal.capacity} pers. max</span>
                  <span>
                    •{" "}
                    {proposal.difficulty === "easy"
                      ? "Facile"
                      : proposal.difficulty === "medium"
                        ? "Moyen"
                        : "Difficile"}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Proposé par {proposal.submittedBy} • {proposal.submittedAt}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Modifier les informations du site</DialogTitle>
            <DialogDescription>
              Mettez à jour les détails de votre site. Les modifications seront synchronisées immédiatement.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="site-name">Nom du site</Label>
              <Input
                id="site-name"
                value={siteData.name}
                onChange={(e) => setSiteData({ ...siteData, name: e.target.value })}
                placeholder="Site d'Abidjan Nord"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="site-address">Adresse complète</Label>
              <Textarea
                id="site-address"
                value={siteData.address}
                onChange={(e) => setSiteData({ ...siteData, address: e.target.value })}
                placeholder="Route de Bingerville..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="site-phone">Téléphone</Label>
                <Input
                  id="site-phone"
                  type="tel"
                  value={siteData.phone}
                  onChange={(e) => setSiteData({ ...siteData, phone: e.target.value })}
                  placeholder="+225 07..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="site-capacity">Capacité/jour</Label>
                <Input
                  id="site-capacity"
                  type="number"
                  value={siteData.capacity}
                  onChange={(e) => setSiteData({ ...siteData, capacity: e.target.value })}
                  placeholder="12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="site-email">Email</Label>
              <Input
                id="site-email"
                type="email"
                value={siteData.email}
                onChange={(e) => setSiteData({ ...siteData, email: e.target.value })}
                placeholder="abidjan.nord@domainebini.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weekday-hours">Horaires semaine</Label>
              <Input
                id="weekday-hours"
                value={siteData.openingHours.weekday}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    openingHours: { ...siteData.openingHours, weekday: e.target.value },
                  })
                }
                placeholder="08:00 - 18:00"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="weekend-hours">Horaires weekend</Label>
              <Input
                id="weekend-hours"
                value={siteData.openingHours.weekend}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    openingHours: { ...siteData.openingHours, weekend: e.target.value },
                  })
                }
                placeholder="09:00 - 19:00"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Annuler
            </Button>
            <Button onClick={handleSaveSiteChanges} className="bg-primary hover:bg-primary/90">
              <Save className="h-4 w-4 mr-2" />
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showProposalDialog} onOpenChange={setShowProposalDialog}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Proposer une nouvelle activité</DialogTitle>
            <DialogDescription>Cette proposition sera envoyée au PDG pour validation</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="activity-name">Nom de l'activité</Label>
              <Input
                id="activity-name"
                value={proposalForm.name}
                onChange={(e) => setProposalForm({ ...proposalForm, name: e.target.value })}
                placeholder="Ex: Parcours VTT, Yoga matinal..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="activity-description">Description détaillée</Label>
              <Textarea
                id="activity-description"
                value={proposalForm.description}
                onChange={(e) => setProposalForm({ ...proposalForm, description: e.target.value })}
                placeholder="Décrivez l'activité..."
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="duration">Durée (minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  value={proposalForm.duration}
                  onChange={(e) => setProposalForm({ ...proposalForm, duration: e.target.value })}
                  placeholder="60"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Prix (CFA)</Label>
                <Input
                  id="price"
                  type="number"
                  value={proposalForm.price}
                  onChange={(e) => setProposalForm({ ...proposalForm, price: e.target.value })}
                  placeholder="10000"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="capacity">Capacité max</Label>
                <Input
                  id="capacity"
                  type="number"
                  value={proposalForm.capacity}
                  onChange={(e) => setProposalForm({ ...proposalForm, capacity: e.target.value })}
                  placeholder="10"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="difficulty">Niveau</Label>
                <Select
                  value={proposalForm.difficulty}
                  onValueChange={(value: any) => setProposalForm({ ...proposalForm, difficulty: value })}
                >
                  <SelectTrigger id="difficulty">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Facile</SelectItem>
                    <SelectItem value="medium">Moyen</SelectItem>
                    <SelectItem value="hard">Difficile</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="equipment">Équipements requis</Label>
              <Textarea
                id="equipment"
                value={proposalForm.equipment}
                onChange={(e) => setProposalForm({ ...proposalForm, equipment: e.target.value })}
                placeholder="VTT, Casques, Protections..."
                rows={2}
              />
            </div>

            <div className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
              <div className="text-xs text-blue-700">
                <p className="font-medium">Processus de validation :</p>
                <ul className="list-disc list-inside mt-1 space-y-0.5">
                  <li>Envoi immédiat au PDG</li>
                  <li>Notification email + push</li>
                  <li>Délai de validation : 2-5 jours</li>
                </ul>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowProposalDialog(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleSubmitProposal}
              disabled={!proposalForm.name || !proposalForm.description}
              className="bg-[#FF9F1C] hover:bg-[#E68A0A]"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Envoyer la proposition
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
