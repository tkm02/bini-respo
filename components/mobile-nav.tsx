"use client"

import { Home, QrCode, Calendar, Users, Menu, Bell } from "lucide-react"
import { cn } from "@/lib/utils"
import type { TabType } from "@/app/dashboard/page"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { FileText, AlertTriangle, BarChart3, MapPin } from "lucide-react"

interface MobileNavProps {
  activeTab: TabType
  onTabChange: (tab: TabType) => void
  userRole: "responsable" | "agent"
}

export function MobileNav({ activeTab, onTabChange, userRole }: MobileNavProps) {
  const mainTabs = [
    { id: "home" as TabType, label: "Home", icon: Home },
    { id: "scanner" as TabType, label: "Scanner", icon: QrCode },
    { id: "team" as TabType, label: "Équipe", icon: Users },
    { id: "reservations" as TabType, label: "Alertes", icon: Bell },
  ]

  const moreTabs = [
    { id: "site" as TabType, label: "Mon Site", icon: MapPin },
    { id: "calendar" as TabType, label: "Calendrier", icon: Calendar },
    { id: "instructions" as TabType, label: "Instructions", icon: FileText },
    { id: "anomalies" as TabType, label: "Anomalies", icon: AlertTriangle },
    ...(userRole === "responsable" ? [{ id: "reports" as TabType, label: "Rapports", icon: BarChart3 }] : []),
  ]

  const isMoreActive = moreTabs.some((tab) => tab.id === activeTab)

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 safe-area-bottom">
      <div className="flex items-center justify-around h-16 max-w-7xl mx-auto px-2">
        {mainTabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex items-center justify-center gap-2 px-4 py-2 rounded-full transition-all duration-200",
                "min-w-[64px] active:scale-95",
                isActive ? "bg-cyan-100 text-cyan-600" : "text-gray-600 hover:text-gray-900",
              )}
            >
              <Icon className={cn("h-6 w-6", isActive ? "stroke-[2]" : "stroke-[1.5]")} />
              {isActive && <span className="text-sm font-medium">{tab.label}</span>}
            </button>
          )
        })}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className={cn(
                "flex items-center justify-center gap-2 px-4 py-2 rounded-full transition-all duration-200",
                "min-w-[64px] active:scale-95",
                isMoreActive ? "bg-cyan-100 text-cyan-600" : "text-gray-600 hover:text-gray-900",
              )}
            >
              <Menu className={cn("h-6 w-6", isMoreActive ? "stroke-[2]" : "stroke-[1.5]")} />
              {isMoreActive && <span className="text-sm font-medium">Plus</span>}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 mb-3 shadow-xl border bg-white">
            {moreTabs.map((tab) => {
              const Icon = tab.icon
              const isTabActive = activeTab === tab.id
              return (
                <DropdownMenuItem
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                    "cursor-pointer py-3 px-4 transition-all rounded-md mx-1 my-0.5",
                    isTabActive ? "bg-cyan-100 text-cyan-600 font-semibold" : "hover:bg-gray-50 text-gray-700",
                  )}
                >
                  <Icon className={cn("h-5 w-5 mr-3")} />
                  <span className="text-sm">{tab.label}</span>
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}
