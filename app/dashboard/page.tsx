"use client"

import { useState } from "react"
import { MobileNav } from "@/components/mobile-nav"
import { DashboardHome } from "@/components/dashboard/home"
import { ScannerTab } from "@/components/dashboard/scanner"
import { SiteTab } from "@/components/dashboard/site"
import { ReservationsTab } from "@/components/dashboard/reservations"
import { TeamTab } from "@/components/dashboard/team"
import { CalendarTab } from "@/components/dashboard/calendar"
import { InstructionsTab } from "@/components/dashboard/instructions"
import { ReportsTab } from "@/components/dashboard/reports"
import { AnomaliesTab } from "@/components/dashboard/anomalies"
import { OfflineIndicator } from "@/components/offline-indicator"
import { InstallPrompt } from "@/components/install-prompt"

export type TabType =
  | "home"
  | "scanner"
  | "site"
  | "reservations"
  | "team"
  | "calendar"
  | "instructions"
  | "reports"
  | "anomalies"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<TabType>("home")
  const userRole = "responsable" // or 'agent' - would come from auth context

  return (
    <div className="min-h-screen bg-background pb-24 safe-area-top safe-area-bottom safe-area-left safe-area-right">
      <OfflineIndicator />
      <InstallPrompt />

      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-4 sm:py-6">
        {activeTab === "home" && <DashboardHome userRole={userRole} onNavigate={setActiveTab} />}
        {activeTab === "scanner" && <ScannerTab userRole={userRole} />}
        {activeTab === "site" && <SiteTab userRole={userRole} />}
        {activeTab === "reservations" && <ReservationsTab userRole={userRole} />}
        {activeTab === "team" && <TeamTab userRole={userRole} />}
        {activeTab === "calendar" && <CalendarTab userRole={userRole} />}
        {activeTab === "instructions" && <InstructionsTab userRole={userRole} />}
        {activeTab === "reports" && <ReportsTab userRole={userRole} />}
        {activeTab === "anomalies" && <AnomaliesTab userRole={userRole} />}
      </div>

      <MobileNav activeTab={activeTab} onTabChange={setActiveTab} userRole={userRole} />
    </div>
  )
}
