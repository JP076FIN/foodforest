import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus } from "lucide-react"

const userPlants = [
  {
    id: 1,
    name: "Onion",
    type: "Vegetable",
    plantedDate: "January 15, 2025",
    status: "Growing",
    image: "/onion-plant-growing.jpg",
  },
  {
    id: 2,
    name: "Chive",
    type: "Herb",
    plantedDate: "February 1, 2025",
    status: "Growing",
    image: "/chive-herb-plant.jpg",
  },
  {
    id: 3,
    name: "Chive",
    type: "Herb",
    plantedDate: "February 1, 2025",
    status: "Growing",
    image: "/chive-herb-plant.jpg",
  },
]

export default function MyForestPage() {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Forest</h1>
            <p className="text-muted-foreground">Track and manage your personal food forest plants</p>
          </div>
          <Button asChild>
            <Link href="/plants">
              <Plus className="w-4 h-4 mr-2" />
              Add Plant
            </Link>
          </Button>
        </div>

        {userPlants.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-bold mb-2">No plants yet</h2>
              <p className="text-muted-foreground mb-6">Start building your food forest by adding your first plant.</p>
              <Button asChild>
                <Link href="/plants">Browse Plants</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {userPlants.map((plant) => (
                <Card key={`${plant.id}-${plant.name}`} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-square relative bg-muted">
                    <img
                      src={plant.image || "/placeholder.svg"}
                      alt={plant.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="bg-primary text-primary-foreground text-xs font-medium px-2.5 py-1 rounded-full">
                        {plant.status}
                      </span>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle>{plant.name}</CardTitle>
                    <CardDescription>{plant.type}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">Planted: {plant.plantedDate}</p>
                    <Button asChild variant="outline" className="w-full bg-transparent">
                      <Link href={`/my-forest/${plant.id}`}>View Details</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Stats Section */}
            <div className="grid sm:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">{userPlants.length}</CardTitle>
                  <CardDescription>Total Plants</CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">{userPlants.filter((p) => p.status === "Growing").length}</CardTitle>
                  <CardDescription>Currently Growing</CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">{new Set(userPlants.map((p) => p.type)).size}</CardTitle>
                  <CardDescription>Plant Types</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
