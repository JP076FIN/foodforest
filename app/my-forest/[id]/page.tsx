import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Droplets, Sun, AlertCircle } from "lucide-react"

const userPlantsData: Record<string, any> = {
  "1": {
    id: 1,
    name: "Onion",
    type: "Vegetable",
    plantedDate: "January 15, 2025",
    status: "Growing",
    image: "/onion-plant-growing-in-soil.jpg",
    schedule: {
      watering: "Every 3 days",
      fertilizing: "Monthly",
      nextWatering: "March 18, 2025",
      nextFertilizing: "April 1, 2025",
    },
    notes: "Growing well in the raised bed. Showing good green growth.",
    careHistory: [
      { date: "March 15, 2025", action: "Watered", notes: "Deep watering" },
      { date: "March 10, 2025", action: "Weeded", notes: "Removed competing weeds" },
      { date: "March 1, 2025", action: "Fertilized", notes: "Applied compost tea" },
    ],
    aboutPlant: {
      sunlight: "Full Sun",
      water: "Moderate",
      spacing: "4-6 inches apart",
      harvest: "90-120 days after planting",
    },
  },
  "2": {
    id: 2,
    name: "Chive",
    type: "Herb",
    plantedDate: "February 1, 2025",
    status: "Growing",
    image: "/chive-herb-plant-green.jpg",
    schedule: {
      watering: "Every 2 days",
      fertilizing: "Every 6 weeks",
      nextWatering: "March 17, 2025",
      nextFertilizing: "March 25, 2025",
    },
    notes: "Thriving in partial shade. Ready for first harvest soon.",
    careHistory: [
      { date: "March 15, 2025", action: "Watered", notes: "Light watering" },
      { date: "March 13, 2025", action: "Watered", notes: "Regular watering" },
      { date: "March 5, 2025", action: "Trimmed", notes: "Removed dead leaves" },
    ],
    aboutPlant: {
      sunlight: "Full Sun to Partial Shade",
      water: "Regular",
      spacing: "6-8 inches apart",
      harvest: "Year-round once established",
    },
  },
}

export default async function MyPlantDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const plant = userPlantsData[id] || userPlantsData["1"]

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/my-forest">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to My Forest
          </Link>
        </Button>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Plant Image */}
          <div className="aspect-square relative bg-muted rounded-lg overflow-hidden">
            <img src={plant.image || "/placeholder.svg"} alt={plant.name} className="w-full h-full object-cover" />
            <div className="absolute top-4 right-4">
              <Badge className="bg-primary">{plant.status}</Badge>
            </div>
          </div>

          {/* Plant Info */}
          <div>
            <div className="mb-4">
              <h1 className="text-4xl font-bold mb-2">{plant.name}</h1>
              <div className="flex gap-2 mb-4">
                <Badge variant="secondary">{plant.type}</Badge>
              </div>
              <p className="text-muted-foreground">Planted on {plant.plantedDate}</p>
            </div>

            {/* Care Schedule */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Care Schedule</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <Droplets className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium">Watering</p>
                    <p className="text-sm text-muted-foreground">{plant.schedule.watering}</p>
                    <p className="text-xs text-muted-foreground mt-1">Next: {plant.schedule.nextWatering}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Sun className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium">Fertilizing</p>
                    <p className="text-sm text-muted-foreground">{plant.schedule.fertilizing}</p>
                    <p className="text-xs text-muted-foreground mt-1">Next: {plant.schedule.nextFertilizing}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notes */}
            {plant.notes && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Notes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{plant.notes}</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* About the Plant */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>About the Plant</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Sun className="w-4 h-4 text-primary" />
                  Sunlight
                </h3>
                <p className="text-muted-foreground text-sm">{plant.aboutPlant.sunlight}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-primary" />
                  Water
                </h3>
                <p className="text-muted-foreground text-sm">{plant.aboutPlant.water}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Spacing</h3>
                <p className="text-muted-foreground text-sm">{plant.aboutPlant.spacing}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Harvest</h3>
                <p className="text-muted-foreground text-sm">{plant.aboutPlant.harvest}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Care History */}
        <Card>
          <CardHeader>
            <CardTitle>Care History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {plant.careHistory.map((entry: any, index: number) => (
                <div key={index} className="flex gap-4 pb-4 border-b last:border-0 last:pb-0">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium">{entry.action}</p>
                      <p className="text-sm text-muted-foreground">{entry.date}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{entry.notes}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
