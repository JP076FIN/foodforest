"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Droplets, Sun, Calendar, TrendingUp } from "lucide-react"

const myPlants = [
  {
    id: 1,
    name: "Apple Tree",
    type: "Fruit Tree",
    size: "Large",
    image: "/apple-tree-with-red-apples.jpg",
    health: 95,
    daysOwned: 245,
    wateringStreak: 12,
    lastWatered: "2 days ago",
  },
  {
    id: 2,
    name: "Blueberry Bush",
    type: "Berry Shrub",
    size: "Medium",
    image: "/blueberry-bush-with-berries.jpg",
    health: 88,
    daysOwned: 180,
    wateringStreak: 8,
    lastWatered: "1 day ago",
  },
  {
    id: 3,
    name: "Rosemary",
    type: "Herb",
    size: "Small",
    image: "/rosemary-herb-plant.jpg",
    health: 92,
    daysOwned: 120,
    wateringStreak: 15,
    lastWatered: "3 days ago",
  },
]

export default function MyPlantsPage() {
  const getHealthColor = (health: number) => {
    if (health >= 90) return "text-green-600"
    if (health >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const getHealthBadge = (health: number) => {
    if (health >= 90) return "Excellent"
    if (health >= 70) return "Good"
    return "Needs Care"
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Plants</h1>
          <p className="text-muted-foreground">Track and care for your personal plant collection</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myPlants.map((plant) => (
            <Card key={plant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative bg-muted">
                <img src={plant.image || "/placeholder.svg"} alt={plant.name} className="w-full h-full object-cover" />
                <Badge className={`absolute top-3 right-3 ${getHealthColor(plant.health)} bg-white`}>
                  {getHealthBadge(plant.health)}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle>{plant.name}</CardTitle>
                <CardDescription>
                  {plant.type} • {plant.size}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {/* Statistics */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">Health: {plant.health}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">{plant.daysOwned} days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">{plant.lastWatered}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">{plant.wateringStreak} day streak</span>
                  </div>
                </div>

                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href={`/plants/${plant.id}`}>View Details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
