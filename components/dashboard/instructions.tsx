"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { AlertCircle, FileText, CheckCircle2, Clock, Plus } from "lucide-react"

interface InstructionsTabProps {
  userRole: "responsable" | "agent"
}

interface Instruction {
  id: string
  type: "permanent" | "daily" | "urgent"
  title: string
  content: string
  author: string
  date: string
  deadline?: string
  read: boolean
  readBy?: string[]
}

export function InstructionsTab({ userRole }: InstructionsTabProps) {
  const [instructions, setInstructions] = useState<Instruction[]>([
    {
      id: "1",
      type: "urgent",
      title: "Tyrolienne #2 en maintenance",
      content:
        "Rediriger tous les clients vers Tyrolienne #1. Proposer un rabais de 15% si demande. Ne pas accepter plus de 4 personnes par créneau.",
      author: "Koffi (Responsable)",
      date: "29 Nov 14:30",
      deadline: "14h45",
      read: false,
    },
    {
      id: "2",
      type: "daily",
      title: "Instructions du jour",
      content:
        "Accueil renforcé ce matin - groupe scolaire de 25 élèves attendu à 10h. Vérifier que tous les équipements de sécurité sont prêts.",
      author: "Koffi (Responsable)",
      date: "29 Nov 08:00",
      read: true,
      readBy: ["Marie", "Jean"],
    },
    {
      id: "3",
      type: "permanent",
      title: "Protocole de sécurité tyrolienne",
      content:
        "Toujours vérifier le harnais avant départ. Double contrôle obligatoire. Poids max 120kg. Enfants de moins de 12 ans doivent être accompagnés.",
      author: "Direction",
      date: "15 Oct",
      read: true,
    },
  ])

  const [showDialog, setShowDialog] = useState(false)
  const [selectedInstruction, setSelectedInstruction] = useState<Instruction | null>(null)

  const handleMarkAsRead = (instructionId: string) => {
    setInstructions((prev) =>
      prev.map((inst) =>
        inst.id === instructionId ? { ...inst, read: true, readBy: [...(inst.readBy || []), "Current User"] } : inst,
      ),
    )
  }

  const urgentInstructions = instructions.filter((i) => i.type === "urgent" && !i.read)

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="pt-2 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Instructions</h1>
          <p className="text-sm text-gray-500 mt-1">
            {urgentInstructions.length > 0
              ? `${urgentInstructions.length} urgente(s) non lue(s)`
              : "Toutes les instructions à jour"}
          </p>
        </div>
        {userRole === "responsable" && (
          <Button size="sm" className="bg-[#2B7A0B]">
            <Plus className="h-4 w-4 mr-1" />
            Nouvelle
          </Button>
        )}
      </div>

      {/* Urgent Instructions */}
      {urgentInstructions.length > 0 && (
        <Card className="border-red-300 bg-red-50">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <CardTitle className="text-lg text-red-900">Instructions urgentes</CardTitle>
              <Badge className="bg-red-600 text-white ml-auto">{urgentInstructions.length}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {urgentInstructions.map((instruction) => (
              <div key={instruction.id} className="p-4 bg-white rounded-lg border border-red-200">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{instruction.title}</h3>
                  {instruction.deadline && (
                    <Badge variant="destructive" className="shrink-0 ml-2">
                      <Clock className="h-3 w-3 mr-1" />
                      Avant {instruction.deadline}
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-700 mb-3">{instruction.content}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">
                    Par {instruction.author} • {instruction.date}
                  </span>
                  <Button
                    size="sm"
                    onClick={() => handleMarkAsRead(instruction.id)}
                    className="bg-[#2B7A0B] hover:bg-[#235F09] h-8"
                  >
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Accuser réception
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Instructions by Type */}
      <div className="space-y-3">
        {/* Daily Instructions */}
        {instructions.filter((i) => i.type === "daily").length > 0 && (
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-lg">Instructions du jour</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {instructions
                .filter((i) => i.type === "daily")
                .map((instruction) => (
                  <button
                    key={instruction.id}
                    onClick={() => {
                      setSelectedInstruction(instruction)
                      setShowDialog(true)
                    }}
                    className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-gray-900 text-sm">{instruction.title}</h3>
                      {instruction.read ? (
                        <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                      ) : (
                        <div className="w-2 h-2 bg-blue-600 rounded-full shrink-0 mt-1" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-2">{instruction.content}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span>{instruction.author}</span>
                      <span>•</span>
                      <span>{instruction.date}</span>
                      {instruction.readBy && instruction.readBy.length > 0 && (
                        <>
                          <span>•</span>
                          <span className="text-green-600">Lu par {instruction.readBy.length}</span>
                        </>
                      )}
                    </div>
                  </button>
                ))}
            </CardContent>
          </Card>
        )}

        {/* Permanent Instructions */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gray-600" />
              <CardTitle className="text-lg">Protocoles permanents</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {instructions
              .filter((i) => i.type === "permanent")
              .map((instruction) => (
                <button
                  key={instruction.id}
                  onClick={() => {
                    setSelectedInstruction(instruction)
                    setShowDialog(true)
                  }}
                  className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 text-sm mb-2">{instruction.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-2">{instruction.content}</p>
                  <span className="text-xs text-gray-500">{instruction.author}</span>
                </button>
              ))}
          </CardContent>
        </Card>
      </div>

      {/* Instruction Detail Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              {selectedInstruction?.type === "urgent" && <Badge className="bg-red-600 text-white">Urgent</Badge>}
              {selectedInstruction?.type === "daily" && <Badge className="bg-blue-600 text-white">Du jour</Badge>}
              {selectedInstruction?.type === "permanent" && <Badge variant="secondary">Permanent</Badge>}
            </div>
            <DialogTitle>{selectedInstruction?.title}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <p className="text-sm text-gray-700 whitespace-pre-line">{selectedInstruction?.content}</p>

            <div className="pt-4 border-t space-y-2">
              <div className="text-xs text-gray-500">
                <span className="font-medium">Créé par :</span> {selectedInstruction?.author}
              </div>
              <div className="text-xs text-gray-500">
                <span className="font-medium">Date :</span> {selectedInstruction?.date}
              </div>
              {selectedInstruction?.readBy && selectedInstruction.readBy.length > 0 && (
                <div className="text-xs text-gray-500">
                  <span className="font-medium">Lu par :</span> {selectedInstruction.readBy.join(", ")}
                </div>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Fermer
            </Button>
            {selectedInstruction && !selectedInstruction.read && (
              <Button
                onClick={() => {
                  handleMarkAsRead(selectedInstruction.id)
                  setShowDialog(false)
                }}
                className="bg-[#2B7A0B]"
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Marquer comme lu
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
