"use client"

import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { WifiOff, RefreshCw } from "lucide-react"

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true)
  const [isSyncing, setIsSyncing] = useState(false)

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      // Trigger sync when coming online
      syncOfflineData()
    }

    const handleOffline = () => {
      setIsOnline(false)
    }

    setIsOnline(navigator.onLine)

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
    }
  }, [])

  const syncOfflineData = async () => {
    setIsSyncing(true)
    // Simulate sync process
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsSyncing(false)
  }

  if (isOnline && !isSyncing) {
    return null // Don't show indicator when online
  }

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-top">
      <Badge
        className={`px-4 py-2 shadow-lg ${isSyncing ? "bg-blue-600 text-white" : "bg-warning text-warning-foreground"}`}
      >
        {isSyncing ? (
          <>
            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
            Synchronisation en cours...
          </>
        ) : (
          <>
            <WifiOff className="h-4 w-4 mr-2" />
            Mode hors ligne
          </>
        )}
      </Badge>
    </div>
  )
}
