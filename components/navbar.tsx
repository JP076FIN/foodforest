"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Sprout, Calendar, Trees, Trophy, Award, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const pathname = usePathname()

  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/plants", label: "My Plants", icon: Sprout },
    { href: "/events", label: "Events", icon: Calendar },
    { href: "/my-forest", label: "My Forest", icon: Trees },
    { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
    { href: "/rewards", label: "Rewards", icon: Award },
  ]

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/"
    }
    return pathname.startsWith(href)
  }

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            {/* Tree trunk */}
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="flex-shrink-0"
            >
              <rect x="14" y="20" width="4" height="8" rx="1" fill="#8B4513" />
              {/* Leaves - layered for depth */}
              <circle cx="16" cy="12" r="8" fill="#4ADE80" />
              <circle cx="12" cy="14" r="6" fill="#22C55E" />
              <circle cx="20" cy="14" r="6" fill="#22C55E" />
              <circle cx="16" cy="16" r="5" fill="#16A34A" />
              {/* Fruits/berries */}
              <circle cx="12" cy="10" r="1.5" fill="#EF4444" />
              <circle cx="20" cy="11" r="1.5" fill="#F59E0B" />
              <circle cx="16" cy="8" r="1.5" fill="#EF4444" />
              <circle cx="18" cy="13" r="1.5" fill="#F59E0B" />
            </svg>
            <span>Food Forest</span>
          </Link>

          <div className="flex items-center gap-6">
            {links.map((link) => {
              const Icon = link.icon
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary relative pb-1 flex items-center gap-1.5",
                    active ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                  {active && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />}
                </Link>
              )
            })}
            <Button asChild variant="ghost" size="sm" className="ml-2">
              <Link href="/profile">
                <User className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
