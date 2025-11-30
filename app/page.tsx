"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Fingerprint, Lock, Mail } from "lucide-react"
import Image from "next/image"

export default function LoginPage() {
  const [loginMethod, setLoginMethod] = useState<"biometric" | "pin" | "email">("biometric")
  const [pin, setPin] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleBiometricLogin = () => {
    console.log("[v0] Biometric login initiated")
    window.location.href = "/dashboard"
  }

  const handlePinLogin = () => {
    if (pin.length === 4) {
      console.log("[v0] PIN login successful")
      window.location.href = "/dashboard"
    }
  }

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      console.log("[v0] Email login successful", { email })
      window.location.href = "/dashboard"
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 safe-area-inset">
      <Card className="w-full max-w-md shadow-lg border border-border bg-card">
        <CardHeader className="space-y-4 text-center pb-6 pt-8">
          <div className="mx-auto w-28 h-28 rounded-2xl flex items-center justify-center overflow-hidden bg-white shadow-md">
            <Image src="/logo.png" alt="Domaine Bini" width={110} height={110} className="object-contain" />
          </div>
          <CardTitle className="text-2xl font-bold text-foreground">DomaineBini</CardTitle>
          <CardDescription className="text-base font-medium text-muted-foreground">Site Manager</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 px-6 pb-8">
          {loginMethod === "biometric" && (
            <div className="space-y-4">
              <Button
                onClick={handleBiometricLogin}
                className="w-full min-h-[56px] text-base bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-md transition-all duration-200 active:scale-95"
                size="lg"
              >
                <Fingerprint className="mr-2 h-6 w-6" />
                Se connecter avec biométrie
              </Button>
              <div className="space-y-3 pt-2">
                <Button
                  variant="outline"
                  onClick={() => setLoginMethod("pin")}
                  className="w-full min-h-[48px] text-sm border-2 border-primary text-primary hover:bg-primary/5 font-medium transition-all duration-200"
                >
                  <Lock className="mr-2 h-5 w-5" />
                  Code PIN
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => setLoginMethod("email")}
                  className="w-full min-h-[48px] text-sm text-primary hover:bg-primary/5 font-medium transition-all duration-200"
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Email / Mot de passe
                </Button>
              </div>
            </div>
          )}

          {loginMethod === "pin" && (
            <div className="space-y-5">
              <div className="space-y-3">
                <Label htmlFor="pin" className="text-base font-semibold text-foreground">
                  Code PIN (4 chiffres)
                </Label>
                <Input
                  id="pin"
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  className="h-16 text-center text-3xl tracking-[0.5em] font-bold border-2 border-input focus:border-primary"
                  placeholder="••••"
                />
              </div>
              <Button
                onClick={handlePinLogin}
                disabled={pin.length !== 4}
                className="w-full min-h-[56px] text-base bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50 font-semibold shadow-md transition-all duration-200 active:scale-95"
              >
                Se connecter
              </Button>
              <Button
                variant="ghost"
                onClick={() => setLoginMethod("biometric")}
                className="w-full text-sm text-primary hover:bg-primary/5 font-medium"
              >
                Retour
              </Button>
            </div>
          )}

          {loginMethod === "email" && (
            <form onSubmit={handleEmailLogin} className="space-y-5">
              <div className="space-y-3">
                <Label htmlFor="email" className="text-base font-semibold text-foreground">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 border-2 border-input focus:border-primary"
                  placeholder="nom@domainebini.com"
                  required
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="password" className="text-base font-semibold text-foreground">
                  Mot de passe
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 border-2 border-input focus:border-primary"
                  placeholder="••••••••"
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={!email || !password}
                className="w-full min-h-[56px] text-base bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50 font-semibold shadow-md transition-all duration-200 active:scale-95"
              >
                Se connecter
              </Button>
              <Button
                variant="ghost"
                type="button"
                onClick={() => setLoginMethod("biometric")}
                className="w-full text-sm text-primary hover:bg-primary/5 font-medium"
              >
                Retour
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
