"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Phone,
  Mail,
  Clock,
  Star,
  CheckCircle2,
  XCircle,
  MessageCircle,
  Plus,
  Send,
  ImageIcon,
  MapPin,
  Video,
  PhoneCall,
  Mic,
  Edit,
  Trash2,
  UserPlus,
} from "lucide-react"

interface TeamTabProps {
  userRole: "responsable" | "agent"
}

interface TeamMember {
  id: string
  name: string
  role: string
  phone: string
  email?: string
  schedule?: string
  status: "active" | "pause" | "absent"
  checkedIn?: string
  pauseUntil?: string
  specialties: string[]
  isResponsable?: boolean
}

interface ChatMessage {
  id: string
  senderId: string
  senderName: string
  message: string
  timestamp: string
  type: "text" | "image" | "location"
  imageUrl?: string
  location?: { lat: number; lng: number; address: string }
}

export function TeamTab({ userRole }: TeamTabProps) {
  const [showChatDialog, setShowChatDialog] = useState(false)
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)
  const [messageInput, setMessageInput] = useState("")
  const [showGroupChat, setShowGroupChat] = useState(false)
  const [isInCall, setIsInCall] = useState(false)
  const [callType, setCallType] = useState<"audio" | "video">("audio")

  const [showAddMemberDialog, setShowAddMemberDialog] = useState(false)
  const [showEditMemberDialog, setShowEditMemberDialog] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)
  const [newMemberForm, setNewMemberForm] = useState({
    name: "",
    role: "",
    phone: "",
    email: "",
    schedule: "",
    specialties: "",
  })

  const team: TeamMember[] = [
    {
      id: "1",
      name: "Koffi KONE",
      role: "Responsable Site",
      phone: "+225 07 XX XX XX XX",
      email: "koffi.kone@domainebini.com",
      status: "active",
      checkedIn: "08:00",
      specialties: ["Toutes permissions"],
      isResponsable: true,
    },
    {
      id: "2",
      name: "Marie Assemian",
      role: "Guide Principal",
      phone: "+225 07 XX XX XX XX",
      schedule: "Lun-Ven 08h-17h",
      status: "active",
      checkedIn: "10:00",
      specialties: ["Tyrolienne", "Rafting"],
    },
    {
      id: "3",
      name: "Jean Kouame",
      role: "Guide",
      phone: "+225 07 XX XX XX XX",
      schedule: "Mar-Sam 10h-18h",
      status: "pause",
      pauseUntil: "5 déc",
      specialties: ["Canoé", "Baignade"],
    },
    {
      id: "4",
      name: "Alphonse Traore",
      role: "Agent Accueil",
      phone: "+225 07 XX XX XX XX",
      schedule: "Lun-Ven 09h-18h",
      status: "absent",
      specialties: ["Accueil", "Scanner QR"],
    },
    {
      id: "5",
      name: "Fatou Bamba",
      role: "Guide",
      phone: "+225 07 XX XX XX XX",
      schedule: "Mer-Dim 09h-18h",
      status: "active",
      checkedIn: "09:15",
      specialties: ["Baignade", "Pique-nique"],
    },
  ]

  const [directMessages] = useState<Record<string, ChatMessage[]>>({
    "2": [
      {
        id: "1",
        senderId: "2",
        senderName: "Marie Assemian",
        message: "Bonjour, le groupe de 10h30 est arrivé en avance",
        timestamp: "10:15",
        type: "text",
      },
      {
        id: "2",
        senderId: "1",
        senderName: "Moi",
        message: "Parfait, tu peux commencer le briefing sécurité",
        timestamp: "10:16",
        type: "text",
      },
      {
        id: "3",
        senderId: "2",
        senderName: "Marie Assemian",
        message: "D'accord, je m'en occupe",
        timestamp: "10:17",
        type: "text",
      },
    ],
  })

  const [groupMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      senderId: "1",
      senderName: "Koffi KONE",
      message: "Bonjour à tous! Rappel: Tyrolienne #2 en maintenance aujourd'hui",
      timestamp: "08:15",
      type: "text",
    },
    {
      id: "2",
      senderId: "2",
      senderName: "Marie Assemian",
      message: "Bien reçu, je préviens les clients",
      timestamp: "08:16",
      type: "text",
    },
    {
      id: "3",
      senderId: "5",
      senderName: "Fatou Bamba",
      message: "Ok compris",
      timestamp: "09:16",
      type: "text",
    },
  ])

  const handleStartCall = (member: TeamMember, type: "audio" | "video") => {
    console.log("[v0] Starting call with", member.name, "type:", type)
    setCallType(type)
    setIsInCall(true)
    setSelectedMember(member)
    setShowChatDialog(true)
    setShowGroupChat(false)

    setTimeout(() => {
      console.log("[v0] Call connected")
    }, 2000)
  }

  const handleEndCall = () => {
    console.log("[v0] Ending call")
    setIsInCall(false)
  }

  const handleSendMessage = () => {
    if (messageInput.trim()) {
      console.log("[v0] Sending message:", messageInput)
      setMessageInput("")
    }
  }

  const handleOpenChat = (member: TeamMember) => {
    setSelectedMember(member)
    setShowChatDialog(true)
    setShowGroupChat(false)
  }

  const handleOpenGroupChat = () => {
    setSelectedMember(null)
    setShowChatDialog(true)
    setShowGroupChat(true)
  }

  const handleAddMember = () => {
    console.log("[v0] Adding new team member:", newMemberForm)
    setShowAddMemberDialog(false)
    setNewMemberForm({
      name: "",
      role: "",
      phone: "",
      email: "",
      schedule: "",
      specialties: "",
    })
    // In production, this would make an API call
  }

  const handleEditMember = (member: TeamMember) => {
    setEditingMember(member)
    setShowEditMemberDialog(true)
  }

  const handleSaveEditMember = () => {
    console.log("[v0] Saving member changes:", editingMember)
    setShowEditMemberDialog(false)
    setEditingMember(null)
    // In production, this would make an API call
  }

  const handleDeleteMember = (memberId: string) => {
    if (confirm("Êtes-vous sûr de vouloir retirer ce membre de l'équipe ?")) {
      console.log("[v0] Deleting member:", memberId)
      // In production, this would make an API call
    }
  }

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="pt-2 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Équipe</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {team.length} membres • {team.filter((m) => m.status === "active").length} actifs
          </p>
        </div>
        {userRole === "responsable" && (
          <Button size="sm" onClick={() => setShowAddMemberDialog(true)} className="bg-primary">
            <Plus className="h-4 w-4 mr-1" />
            Ajouter
          </Button>
        )}
      </div>

      <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-secondary/5">
        <CardContent className="p-4">
          <Button
            onClick={handleOpenGroupChat}
            className="w-full h-auto py-4 flex items-center justify-between bg-primary hover:bg-primary/90"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div className="text-left">
                <p className="font-semibold">Chat d'équipe</p>
                <p className="text-xs text-white/80">Conversation de groupe</p>
              </div>
            </div>
            <Badge className="bg-secondary text-white">3 nouveaux</Badge>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Présence du jour</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {team.slice(0, 4).map((member) => (
            <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2">
                {member.status === "active" ? (
                  <CheckCircle2 className="h-5 w-5 text-success" />
                ) : (
                  <XCircle className="h-5 w-5 text-destructive" />
                )}
                <div>
                  <p className="text-sm font-medium text-foreground">{member.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {member.checkedIn ? `Check-in ${member.checkedIn}` : "Pas encore arrivé"}
                  </p>
                </div>
              </div>
              <Badge
                variant={member.status === "active" ? "default" : member.status === "pause" ? "secondary" : "outline"}
                className={
                  member.status === "active"
                    ? "bg-success/10 text-success border-success/20"
                    : member.status === "pause"
                      ? "bg-warning/10 text-warning border-warning/20"
                      : "border-destructive/30 text-destructive"
                }
              >
                {member.status === "active"
                  ? "Présent"
                  : member.status === "pause"
                    ? `Pause (${member.pauseUntil})`
                    : "Absent"}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="space-y-3">
        {team.map((member) => (
          <Card
            key={member.id}
            className={
              member.status === "absent"
                ? "border-destructive/20 bg-destructive/5"
                : member.status === "pause"
                  ? "border-warning/20 bg-warning/5"
                  : ""
            }
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold shrink-0">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-foreground">{member.name}</p>
                        {member.isResponsable && <Star className="h-4 w-4 text-secondary fill-secondary" />}
                      </div>
                      <p className="text-sm text-muted-foreground">{member.role}</p>
                    </div>
                    <Badge
                      variant={
                        member.status === "active" ? "default" : member.status === "pause" ? "secondary" : "outline"
                      }
                      className={
                        member.status === "active"
                          ? "bg-success/10 text-success border-success/20"
                          : member.status === "pause"
                            ? "bg-warning/10 text-warning border-warning/20"
                            : "border-destructive/30 text-destructive"
                      }
                    >
                      {member.status === "active"
                        ? "Actif"
                        : member.status === "pause"
                          ? `Pause (${member.pauseUntil})`
                          : "Absent"}
                    </Badge>
                  </div>

                  <div className="space-y-1 mb-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Phone className="h-3 w-3" />
                      <span>{member.phone}</span>
                    </div>
                    {member.email && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Mail className="h-3 w-3" />
                        <span>{member.email}</span>
                      </div>
                    )}
                    {member.schedule && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>Horaires: {member.schedule}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {member.specialties.map((specialty) => (
                      <Badge
                        key={specialty}
                        variant="outline"
                        className="text-xs bg-primary/5 border-primary/20 text-primary"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2 flex-wrap">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 min-w-[100px] border-primary/30 text-primary bg-transparent"
                      onClick={() => handleStartCall(member, "audio")}
                    >
                      <PhoneCall className="h-3 w-3 mr-1" />
                      Appeler
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 min-w-[100px] border-primary/30 text-primary bg-transparent"
                      onClick={() => handleStartCall(member, "video")}
                    >
                      <Video className="h-3 w-3 mr-1" />
                      Vidéo
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 min-w-[100px] border-secondary/50 text-secondary bg-transparent"
                      onClick={() => handleOpenChat(member)}
                    >
                      <MessageCircle className="h-3 w-3 mr-1" />
                      Message
                    </Button>
                  </div>

                  {userRole === "responsable" && !member.isResponsable && (
                    <div className="flex gap-2 mt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex-1 text-xs"
                        onClick={() => handleEditMember(member)}
                      >
                        <Edit className="h-3 w-3 mr-1" />
                        Modifier
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="flex-1 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => handleDeleteMember(member.id)}
                      >
                        <Trash2 className="h-3 w-3 mr-1" />
                        Retirer
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={showAddMemberDialog} onOpenChange={setShowAddMemberDialog}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Ajouter un membre à l'équipe</DialogTitle>
            <DialogDescription>Remplissez les informations du nouveau membre</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="new-name">Nom complet</Label>
                <Input
                  id="new-name"
                  value={newMemberForm.name}
                  onChange={(e) => setNewMemberForm({ ...newMemberForm, name: e.target.value })}
                  placeholder="Jean Kouame"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="new-role">Poste</Label>
                <Select
                  value={newMemberForm.role}
                  onValueChange={(value) => setNewMemberForm({ ...newMemberForm, role: value })}
                >
                  <SelectTrigger id="new-role">
                    <SelectValue placeholder="Sélectionner" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Guide Principal">Guide Principal</SelectItem>
                    <SelectItem value="Guide">Guide</SelectItem>
                    <SelectItem value="Agent Accueil">Agent Accueil</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-phone">Téléphone</Label>
              <Input
                id="new-phone"
                type="tel"
                value={newMemberForm.phone}
                onChange={(e) => setNewMemberForm({ ...newMemberForm, phone: e.target.value })}
                placeholder="+225 07 XX XX XX XX"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-email">Email (optionnel)</Label>
              <Input
                id="new-email"
                type="email"
                value={newMemberForm.email}
                onChange={(e) => setNewMemberForm({ ...newMemberForm, email: e.target.value })}
                placeholder="jean@domainebini.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-schedule">Horaires</Label>
              <Input
                id="new-schedule"
                value={newMemberForm.schedule}
                onChange={(e) => setNewMemberForm({ ...newMemberForm, schedule: e.target.value })}
                placeholder="Lun-Ven 08h-17h"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="new-specialties">Spécialités</Label>
              <Textarea
                id="new-specialties"
                value={newMemberForm.specialties}
                onChange={(e) => setNewMemberForm({ ...newMemberForm, specialties: e.target.value })}
                placeholder="Tyrolienne, Rafting, Baignade..."
                rows={2}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddMemberDialog(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleAddMember}
              disabled={!newMemberForm.name || !newMemberForm.phone}
              className="bg-primary"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Ajouter
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showEditMemberDialog} onOpenChange={setShowEditMemberDialog}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Modifier le membre</DialogTitle>
            <DialogDescription>Mettez à jour les informations de {editingMember?.name}</DialogDescription>
          </DialogHeader>

          {editingMember && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Nom complet</Label>
                  <Input
                    id="edit-name"
                    value={editingMember.name}
                    onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="edit-role">Poste</Label>
                  <Input
                    id="edit-role"
                    value={editingMember.role}
                    onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-phone">Téléphone</Label>
                <Input
                  id="edit-phone"
                  type="tel"
                  value={editingMember.phone}
                  onChange={(e) => setEditingMember({ ...editingMember, phone: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-email">Email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editingMember.email || ""}
                  onChange={(e) => setEditingMember({ ...editingMember, email: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-schedule">Horaires</Label>
                <Input
                  id="edit-schedule"
                  value={editingMember.schedule || ""}
                  onChange={(e) => setEditingMember({ ...editingMember, schedule: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-status">Statut</Label>
                <Select
                  value={editingMember.status}
                  onValueChange={(value: any) => setEditingMember({ ...editingMember, status: value })}
                >
                  <SelectTrigger id="edit-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Actif</SelectItem>
                    <SelectItem value="pause">En pause</SelectItem>
                    <SelectItem value="absent">Absent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditMemberDialog(false)}>
              Annuler
            </Button>
            <Button onClick={handleSaveEditMember} className="bg-primary">
              <Edit className="h-4 w-4 mr-2" />
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={showChatDialog} onOpenChange={setShowChatDialog}>
        <DialogContent className="max-w-md h-[600px] p-0 flex flex-col">
          <DialogHeader className="p-4 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {showGroupChat ? (
                  <>
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <DialogTitle className="text-base">Chat d'équipe</DialogTitle>
                      <p className="text-xs text-gray-500">{team.length} membres</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                      {selectedMember?.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <DialogTitle className="text-base">{selectedMember?.name}</DialogTitle>
                      <p className="text-xs text-gray-500">
                        {isInCall
                          ? callType === "video"
                            ? "Appel vidéo en cours..."
                            : "Appel audio en cours..."
                          : selectedMember?.role}
                      </p>
                    </div>
                  </>
                )}
              </div>
              {isInCall && (
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={handleEndCall}
                  className="bg-destructive hover:bg-destructive/90"
                >
                  <PhoneCall className="h-4 w-4 mr-1" />
                  Raccrocher
                </Button>
              )}
            </div>
          </DialogHeader>

          {isInCall && (
            <div className="flex-1 bg-gray-900 flex items-center justify-center relative">
              {callType === "video" ? (
                <div className="w-full h-full relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-gray-900 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Video className="h-16 w-16 mx-auto mb-4 animate-pulse" />
                      <p className="text-lg font-semibold">Appel vidéo avec {selectedMember?.name}</p>
                      <p className="text-sm text-white/70 mt-2">Connexion établie</p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 w-24 h-32 bg-gray-800 rounded-lg border-2 border-white/20"></div>
                </div>
              ) : (
                <div className="text-center text-white">
                  <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white font-bold text-3xl mx-auto mb-4">
                    {selectedMember?.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <p className="text-lg font-semibold">{selectedMember?.name}</p>
                  <p className="text-sm text-white/70 mt-2">Appel en cours...</p>
                  <div className="flex gap-4 mt-8 justify-center">
                    <button className="w-14 h-14 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition">
                      <Mic className="h-6 w-6" />
                    </button>
                    <button className="w-14 h-14 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition">
                      <Video className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {!isInCall && (
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {(showGroupChat ? groupMessages : directMessages[selectedMember?.id || ""] || []).map((msg) => {
                const isOwnMessage = msg.senderId === "1" || msg.senderName === "Moi"

                return (
                  <div key={msg.id} className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                        isOwnMessage ? "bg-primary text-white" : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      {!isOwnMessage && showGroupChat && (
                        <p className="text-xs font-medium mb-1 opacity-70">{msg.senderName}</p>
                      )}
                      <p className="text-sm">{msg.message}</p>
                      <p className={`text-xs mt-1 ${isOwnMessage ? "text-white/70" : "text-gray-500"}`}>
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {!isInCall && (
            <div className="p-4 border-t bg-white">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="shrink-0">
                  <ImageIcon className="h-5 w-5 text-gray-500" />
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <MapPin className="h-5 w-5 text-gray-500" />
                </Button>
                <Input
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Écrire un message..."
                  className="flex-1"
                />
                <Button
                  size="icon"
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim()}
                  className="bg-primary hover:bg-primary/90 shrink-0"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">Messages chiffrés • Historique 30 jours</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
