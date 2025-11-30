"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download, X } from "lucide-react"

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showPrompt, setShowPrompt] = useState(false)

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      // Show prompt after 30 seconds
      setTimeout(() => {
        setShowPrompt(true)
      }, 30000)
    }

    window.addEventListener("beforeinstallprompt", handler)

    return () => {
      window.removeEventListener("beforeinstallprompt", handler)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === "accepted") {
      console.log("PWA installed")
    }

    setDeferredPrompt(null)
    setShowPrompt(false)
  }

  if (!showPrompt || !deferredPrompt) {
    return null
  }

  return (
    <div className="fixed bottom-24 left-4 right-4 z-50 animate-in slide-in-from-bottom">
      <Card className="border-2 border-primary shadow-2xl">
        <CardContent className="p-4">
          <button
            onClick={() => setShowPrompt(false)}
            className="absolute top-2 right-2 p-1 hover:bg-muted rounded-full"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-primary-foreground">DB</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-foreground mb-1">Installer DomaineBini Manager</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Accédez rapidement à l'app depuis votre écran d'accueil. Fonctionne hors ligne.
              </p>
              <Button onClick={handleInstall} className="w-full bg-primary hover:bg-primary/90">
                <Download className="h-4 w-4 mr-2" />
                Installer l'application
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
