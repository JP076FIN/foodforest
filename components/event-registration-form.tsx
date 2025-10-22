"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface EventRegistrationFormProps {
  event: {
    id: number
    title: string
    times: string[]
    ec: number
  }
}

export function EventRegistrationForm({ event }: EventRegistrationFormProps) {
  const [isRegistered, setIsRegistered] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Event registration:", formData)
    setIsRegistered(true)
  }

  if (isRegistered) {
    return (
      <Card className="text-center py-8">
        <CardContent>
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">You are registered!</h2>
          <p className="text-muted-foreground mb-6">
            We've sent a confirmation email to {formData.email} with event details.
          </p>
          <div className="flex flex-col gap-3">
            <Button asChild variant="outline">
              <Link href="/events">Browse More Events</Link>
            </Button>
            <Button asChild>
              <Link href="/my-forest">Go to My Forest</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Register for Event</CardTitle>
        <p className="text-sm text-muted-foreground">
          Earn <span className="font-semibold text-amber-600">{event.ec} EC</span> by attending
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              required
              className="mt-1.5"
            />
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              required
              className="mt-1.5"
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="(555) 123-4567"
              value={formData.phone}
              onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
              className="mt-1.5"
            />
          </div>

          <Button type="submit" className="w-full" size="lg">
            Register Now
          </Button>

          <p className="text-xs text-muted-foreground text-center">By registering, you agree to our event policies.</p>
        </form>
      </CardContent>
    </Card>
  )
}
