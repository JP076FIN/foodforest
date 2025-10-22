import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowLeft, Droplets, Sun, Thermometer } from "lucide-react"

const plantsData: Record<string, any> = {
  "1": {
    id: 1,
    name: "Apple Tree",
    type: "Fruit Tree",
    size: "Large",
    hasFruit: true,
    image: "/apple-tree-with-red-apples.jpg",
    description:
      "A classic fruit tree that produces delicious apples. Perfect for the canopy layer of your food forest. This particular tree has been thriving in your garden for over 8 months.",
    currentOwner: {
      health: 95,
      daysOwned: 245,
      wateringStreak: 12,
      lastWatered: "2 days ago",
      acquisitionDate: "May 15, 2024",
    },
    plantInfo: {
      sunlight: "Full Sun (6-8 hours)",
      water: "Moderate",
      temperature: "Hardy to -30°F",
      spacing: "15-20 feet apart",
      harvest: "Late Summer to Fall",
    },
    previousOwners: [
      {
        name: "Sarah Johnson",
        duration: "180 days",
        healthAtTransfer: 92,
        transferDate: "May 14, 2024",
        reason: "Moving to new location",
      },
      {
        name: "Michael Chen",
        duration: "365 days",
        healthAtTransfer: 88,
        transferDate: "Nov 15, 2023",
        reason: "Garden redesign",
      },
      {
        name: "Emma Rodriguez",
        duration: "120 days",
        healthAtTransfer: 85,
        transferDate: "Jul 18, 2023",
        reason: "Downsizing garden",
      },
    ],
  },
  "2": {
    id: 2,
    name: "Blueberry Bush",
    type: "Berry Shrub",
    size: "Medium",
    hasFruit: true,
    image: "/blueberry-bush-with-berries.jpg",
    description:
      "A productive berry shrub that thrives in acidic soil. Excellent for the shrub layer of your food forest.",
    currentOwner: {
      health: 85,
      daysOwned: 150,
      wateringStreak: 8,
      lastWatered: "5 days ago",
      acquisitionDate: "Oct 1, 2023",
    },
    plantInfo: {
      sunlight: "Full Sun to Partial Shade",
      water: "Regular",
      temperature: "Hardy to -20°F",
      spacing: "4-6 feet apart",
      harvest: "Mid to Late Summer",
    },
    previousOwners: [
      {
        name: "John Doe",
        duration: "100 days",
        healthAtTransfer: 80,
        transferDate: "Sep 30, 2023",
        reason: "Garden expansion",
      },
    ],
  },
  "3": {
    id: 3,
    name: "Rosemary",
    type: "Herb",
    size: "Small",
    hasFruit: false,
    image: "/rosemary-herb-plant.jpg",
    description:
      "A fragrant Mediterranean herb perfect for the herb layer. Drought-tolerant and evergreen in mild climates.",
    currentOwner: {
      health: 90,
      daysOwned: 365,
      wateringStreak: 20,
      lastWatered: "1 day ago",
      acquisitionDate: "Apr 1, 2023",
    },
    plantInfo: {
      sunlight: "Full Sun",
      water: "Low to Moderate",
      temperature: "Hardy to 20°F",
      spacing: "2-3 feet apart",
      harvest: "Year-round",
    },
    previousOwners: [
      {
        name: "Jane Smith",
        duration: "150 days",
        healthAtTransfer: 85,
        transferDate: "Mar 15, 2023",
        reason: "Garden relocation",
      },
    ],
  },
}

export default async function PlantDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const plant = plantsData[id] || plantsData["1"]

  const getHealthColor = (health: number) => {
    if (health >= 90) return "text-green-600"
    if (health >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/plants">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to My Plants
          </Link>
        </Button>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Plant Image */}
          <div className="aspect-square relative bg-muted rounded-lg overflow-hidden">
            <img src={plant.image || "/placeholder.svg"} alt={plant.name} className="w-full h-full object-cover" />
          </div>

          {/* Plant Info */}
          <div>
            <div className="mb-4">
              <h1 className="text-4xl font-bold mb-2">{plant.name}</h1>
              <div className="flex gap-2">
                <Badge variant="secondary">{plant.type}</Badge>
                <Badge variant="outline">{plant.size}</Badge>
                {plant.hasFruit && <Badge className="bg-primary">Produces Fruit</Badge>}
              </div>
            </div>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{plant.description}</p>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Your Plant Stats</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Health</p>
                  <p className={`text-2xl font-bold ${getHealthColor(plant.currentOwner.health)}`}>
                    {plant.currentOwner.health}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Days Owned</p>
                  <p className="text-2xl font-bold">{plant.currentOwner.daysOwned}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Watering Streak</p>
                  <p className="text-2xl font-bold">{plant.currentOwner.wateringStreak} days</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Last Watered</p>
                  <p className="text-2xl font-bold">{plant.currentOwner.lastWatered}</p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Info Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Sun className="w-5 h-5 text-primary" />
                    <CardTitle className="text-sm">Sunlight</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{plant.plantInfo.sunlight}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-primary" />
                    <CardTitle className="text-sm">Water</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{plant.plantInfo.water}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-primary" />
                    <CardTitle className="text-sm">Temperature</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{plant.plantInfo.temperature}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Harvest</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{plant.plantInfo.harvest}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Previous Owners</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Owner</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Health at Transfer</TableHead>
                  <TableHead>Transfer Date</TableHead>
                  <TableHead>Reason</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {plant.previousOwners.map((owner: any, index: number) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{owner.name}</TableCell>
                    <TableCell>{owner.duration}</TableCell>
                    <TableCell>
                      <span className={getHealthColor(owner.healthAtTransfer)}>{owner.healthAtTransfer}%</span>
                    </TableCell>
                    <TableCell>{owner.transferDate}</TableCell>
                    <TableCell className="text-muted-foreground">{owner.reason}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* About the Plant */}
        <Card>
          <CardHeader>
            <CardTitle>About the Plant</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Spacing</h3>
                <p className="text-muted-foreground">{plant.plantInfo.spacing}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Harvest Season</h3>
                <p className="text-muted-foreground">{plant.plantInfo.harvest}</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Acquired On</h3>
                <p className="text-muted-foreground">{plant.currentOwner.acquisitionDate}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
