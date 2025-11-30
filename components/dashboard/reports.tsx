import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TrendingUp, DollarSign, Users, Star, Download, Share2 } from "lucide-react"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

interface ReportsTabProps {
  userRole: "responsable" | "agent"
}

export function ReportsTab({ userRole }: ReportsTabProps) {
  // Mock data for charts
  const revenueData = [
    { month: "Jan", revenue: 1800000 },
    { month: "Fév", revenue: 2100000 },
    { month: "Mar", revenue: 2450000 },
    { month: "Avr", revenue: 2200000 },
    { month: "Mai", revenue: 2650000 },
    { month: "Juin", revenue: 2900000 },
  ]

  const visitorsData = [
    { day: "Lun", visitors: 38 },
    { day: "Mar", visitors: 42 },
    { day: "Mer", visitors: 35 },
    { day: "Jeu", visitors: 48 },
    { day: "Ven", visitors: 52 },
    { day: "Sam", visitors: 65 },
    { day: "Dim", visitors: 58 },
  ]

  const paymentMethodsData = [
    { name: "Mobile Money", value: 60, color: "#2B7A0B" },
    { name: "Carte Bancaire", value: 35, color: "#FF9F1C" },
    { name: "Espèces", value: 5, color: "#76C043" },
  ]

  const provenanceData = [
    { name: "Local (Abidjan)", value: 45, color: "#2B7A0B" },
    { name: "National", value: 35, color: "#FF9F1C" },
    { name: "International", value: 20, color: "#76C043" },
  ]

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="pt-2 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Rapports</h1>
          <p className="text-sm text-gray-500 mt-1">Analytiques et performances</p>
        </div>
        <Select defaultValue="month">
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Aujourd'hui</SelectItem>
            <SelectItem value="week">Cette semaine</SelectItem>
            <SelectItem value="month">Ce mois</SelectItem>
            <SelectItem value="year">Cette année</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-gradient-to-br from-[#2B7A0B] to-[#3D9615] text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="h-5 w-5" />
              <TrendingUp className="h-4 w-4" />
            </div>
            <p className="text-2xl font-bold">2.45M</p>
            <p className="text-xs text-white/80 mt-1">Revenue ce mois</p>
            <div className="flex items-center gap-1 mt-2 text-xs">
              <TrendingUp className="h-3 w-3" />
              <span>+15% vs mois précédent</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-[#FF9F1C] to-[#E68A0A] text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Users className="h-5 w-5" />
              <TrendingUp className="h-4 w-4" />
            </div>
            <p className="text-2xl font-bold">1,247</p>
            <p className="text-xs text-white/80 mt-1">Visiteurs ce mois</p>
            <div className="flex items-center gap-1 mt-2 text-xs">
              <TrendingUp className="h-3 w-3" />
              <span>+8% vs mois précédent</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-[#76C043] to-[#5FA032] text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Star className="h-5 w-5" />
              <Badge className="bg-white/20 text-white border-white/30 text-xs">127 avis</Badge>
            </div>
            <p className="text-2xl font-bold">4.8/5</p>
            <p className="text-xs text-white/80 mt-1">Satisfaction client</p>
            <div className="flex items-center gap-1 mt-2 text-xs">
              <TrendingUp className="h-3 w-3" />
              <span>+0.3 vs mois précédent</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Users className="h-5 w-5 text-gray-500" />
              <Badge variant="outline" className="text-xs">
                Moyenne
              </Badge>
            </div>
            <p className="text-2xl font-bold text-gray-900">42</p>
            <p className="text-xs text-gray-500 mt-1">Visiteurs/jour</p>
            <div className="flex items-center gap-1 mt-2 text-xs text-green-600">
              <TrendingUp className="h-3 w-3" />
              <span>+5% cette semaine</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Revenue (6 derniers mois)</CardTitle>
            <Button variant="outline" size="sm">
              <Download className="h-3 w-3 mr-1" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value: any) => `${(value / 1000000).toFixed(2)}M CFA`}
                contentStyle={{ fontSize: 12 }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#2B7A0B"
                strokeWidth={3}
                dot={{ fill: "#2B7A0B", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Visitors Chart */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Visiteurs (7 derniers jours)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={visitorsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ fontSize: 12 }} />
              <Bar dataKey="visitors" fill="#FF9F1C" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Pie Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Méthodes de paiement</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={paymentMethodsData}
                  cx="50%"
                  cy="50%"
                  outerRadius={60}
                  dataKey="value"
                  label={(entry) => `${entry.value}%`}
                >
                  {paymentMethodsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {paymentMethodsData.map((method) => (
                <div key={method.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: method.color }} />
                    <span className="text-gray-600">{method.name}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{method.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Provenance clients</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={provenanceData}
                  cx="50%"
                  cy="50%"
                  outerRadius={60}
                  dataKey="value"
                  label={(entry) => `${entry.value}%`}
                >
                  {provenanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {provenanceData.map((source) => (
                <div key={source.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: source.color }} />
                    <span className="text-gray-600">{source.name}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{source.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Export Actions */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="w-full bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
            <Button variant="outline" className="w-full bg-transparent">
              <Share2 className="h-4 w-4 mr-2" />
              Partager
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
