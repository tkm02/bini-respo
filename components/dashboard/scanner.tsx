"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Camera, CheckCircle2, XCircle, Users, Clock, AlertCircle } from "lucide-react"
import { Html5Qrcode } from "html5-qrcode"

interface ScannerTabProps {
  userRole: "responsable" | "agent"
}

interface QRData {
  reference: string
  bookingId: string
  visitorName: string
  siteId: string
  date: string
  time: string
  guests: number
  activities: string[]
  hash: string
  used: boolean
  signature: string
}

export function ScannerTab({ userRole }: ScannerTabProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [flashOn, setFlashOn] = useState(false)
  const [scannedQR, setScannedQR] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const [cameraPermission, setCameraPermission] = useState<"granted" | "denied" | "prompt">("prompt")

  const startScanning = async () => {
    try {
      setError(null)
      setIsScanning(true)

      // Request camera permission
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      setCameraPermission("granted")
      stream.getTracks().forEach((track) => track.stop()) // Stop the test stream

      // Initialize scanner
      const scanner = new Html5Qrcode("qr-reader")
      scannerRef.current = scanner

      await scanner.start(
        { facingMode: "environment" }, // Use back camera
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        async (decodedText) => {
          console.log("[v0] QR Code detected:", decodedText)

          // Stop scanning
          await stopScanning()

          try {
            const qrData: QRData = JSON.parse(decodedText)

            // Validate QR structure
            if (!qrData.bookingId || !qrData.reference) {
              setError("QR code invalide ou corrompu")
              setIsScanning(false)
              return
            }

            console.log("[v0] Sending booking ID to database:", qrData.bookingId)

            // Simulate API call to database
            const response = await fetch(`/api/reservations/${qrData.bookingId}`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ qrHash: qrData.hash, signature: qrData.signature }),
            })

            if (!response.ok) {
              const errorData = await response.json()
              setError(errorData.message || "Erreur de validation")
              setIsScanning(false)
              return
            }

            const reservationData = await response.json()

            // Display scanned data
            setScannedQR({
              ...qrData,
              ...reservationData,
              status: qrData.used ? "already-used" : "valid",
            })
          } catch (err) {
            console.error("[v0] QR parsing error:", err)
            setError("Impossible de lire le QR code")
          }

          setIsScanning(false)
        },
        (errorMessage) => {
          // Scanning errors - ignore them
        },
      )
    } catch (err: any) {
      console.error("[v0] Camera error:", err)
      if (err.name === "NotAllowedError") {
        setCameraPermission("denied")
        setError("Accès à la caméra refusé. Autorisez l'accès dans les paramètres.")
      } else {
        setError("Impossible d'accéder à la caméra")
      }
      setIsScanning(false)
    }
  }

  const stopScanning = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop()
        scannerRef.current = null
      } catch (err) {
        console.error("[v0] Error stopping scanner:", err)
      }
    }
  }

  const handleValidate = async () => {
    try {
      await fetch(`/api/reservations/${scannedQR.bookingId}/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      })

      setScannedQR({ ...scannedQR, validated: true })
      setTimeout(() => {
        setScannedQR(null)
      }, 2000)
    } catch (err) {
      console.error("[v0] Validation error:", err)
      setError("Erreur lors de la validation")
    }
  }

  useEffect(() => {
    return () => {
      stopScanning()
    }
  }, [])

  return (
    <div className="space-y-6 pb-20">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Scanner QR</h1>
        <p className="text-base text-muted-foreground mt-2">Scannez les QR codes des visiteurs</p>
      </div>

      {error && (
        <Card className="border-destructive bg-destructive/5">
          <CardContent className="p-4 flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <p className="text-sm text-destructive font-medium">{error}</p>
          </CardContent>
        </Card>
      )}

      <Card className="overflow-hidden border-0 shadow-xl">
        <CardContent className="p-0">
          <div className="relative aspect-square bg-gray-900 flex items-center justify-center">
            {!isScanning && !scannedQR && (
              <div className="text-center space-y-6 p-6">
                <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto">
                  <Camera className="h-12 w-12 text-white/70" />
                </div>
                <p className="text-white/80 text-base font-medium">
                  {cameraPermission === "denied"
                    ? "Autorisez l'accès à la caméra dans les paramètres"
                    : "Appuyez sur le bouton pour scanner"}
                </p>
              </div>
            )}

            {/* Real QR scanner view */}
            {isScanning && <div id="qr-reader" className="w-full h-full"></div>}

            {scannedQR && !scannedQR.validated && (
              <div className="absolute inset-0 bg-card p-6 overflow-auto">
                <div className="space-y-5">
                  <div className="flex items-center justify-center">
                    <div
                      className={`w-20 h-20 rounded-full flex items-center justify-center ${
                        scannedQR.status === "valid"
                          ? "bg-success/20"
                          : scannedQR.status === "already-used"
                            ? "bg-destructive/20"
                            : "bg-warning/20"
                      }`}
                    >
                      {scannedQR.status === "valid" ? (
                        <CheckCircle2 className="h-10 w-10 text-success" />
                      ) : (
                        <XCircle className="h-10 w-10 text-destructive" />
                      )}
                    </div>
                  </div>

                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-foreground mb-2">{scannedQR.visitorName}</h3>
                    <p className="text-sm text-muted-foreground font-mono">{scannedQR.reference}</p>
                    {scannedQR.status === "already-used" && (
                      <Badge className="mt-2 bg-destructive/20 text-destructive">Déjà scanné</Badge>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                      <Users className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Invités</p>
                        <p className="text-base font-bold text-foreground">{scannedQR.guests} pax</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-muted rounded-xl">
                      <Clock className="h-5 w-5 text-accent" />
                      <div>
                        <p className="text-xs text-muted-foreground">Heure</p>
                        <p className="text-base font-bold text-foreground">{scannedQR.time}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-muted-foreground">Activités</p>
                    <div className="flex flex-wrap gap-2">
                      {scannedQR.activities.map((activity: string) => (
                        <Badge
                          key={activity}
                          className="bg-primary/15 text-primary border-0 px-3 py-1.5 text-sm font-semibold"
                        >
                          {activity}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {scannedQR.paid && (
                    <div className="flex items-center gap-3 p-4 bg-success/10 border-2 border-success/30 rounded-xl">
                      <CheckCircle2 className="h-5 w-5 text-success" />
                      <span className="text-sm text-success font-semibold">Paiement confirmé</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {scannedQR?.validated && (
              <div className="absolute inset-0 bg-success flex items-center justify-center">
                <div className="text-center text-white space-y-6">
                  <CheckCircle2 className="h-24 w-24 mx-auto animate-bounce" />
                  <div>
                    <p className="text-2xl font-bold">Présence validée!</p>
                    <p className="text-base mt-2 text-white/90">QR code marqué comme utilisé</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {!scannedQR && (
        <Button
          onClick={startScanning}
          disabled={isScanning || cameraPermission === "denied"}
          className="w-full h-16 text-lg bg-primary hover:bg-primary/90 disabled:opacity-50 shadow-lg font-semibold"
          size="lg"
        >
          <Camera className="mr-3 h-6 w-6" />
          {isScanning ? "Scan en cours..." : "Démarrer le scan"}
        </Button>
      )}

      {scannedQR && !scannedQR.validated && userRole === "responsable" && scannedQR.status === "valid" && (
        <div className="grid grid-cols-2 gap-4">
          <Button
            variant="outline"
            onClick={() => setScannedQR(null)}
            className="h-16 text-base border-2 border-border hover:bg-muted font-semibold"
          >
            <XCircle className="mr-2 h-5 w-5" />
            Annuler
          </Button>
          <Button
            onClick={handleValidate}
            className="h-16 text-base bg-success hover:bg-success/90 shadow-lg font-semibold"
          >
            <CheckCircle2 className="mr-2 h-5 w-5" />
            Valider présence
          </Button>
        </div>
      )}

      {scannedQR && scannedQR.status === "already-used" && (
        <Button
          onClick={() => setScannedQR(null)}
          variant="outline"
          className="w-full h-16 text-base border-2 border-destructive text-destructive hover:bg-destructive/10 font-semibold"
        >
          Fermer
        </Button>
      )}

      <Card className="border-0 shadow-md">
        <CardHeader className="pb-4">
          <CardTitle className="text-xl font-bold">Derniers scans</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { time: "14:28", ref: "BINI-ABC123", name: "Jean Dupont", guests: 4 },
            { time: "14:15", ref: "BINI-XYZ789", name: "Marie Martin", guests: 2 },
            { time: "13:45", ref: "BINI-DEF456", name: "Laurent Durand", guests: 6 },
          ].map((scan) => (
            <div key={scan.ref} className="flex items-center justify-between p-4 bg-muted rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-6 w-6 text-success" />
                </div>
                <div>
                  <p className="text-base font-semibold text-foreground">{scan.name}</p>
                  <p className="text-sm text-muted-foreground font-mono">
                    {scan.ref} • {scan.guests} pax
                  </p>
                </div>
              </div>
              <span className="text-sm text-muted-foreground font-semibold">{scan.time}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
