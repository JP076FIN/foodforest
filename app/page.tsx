import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Leaf, Calendar, Sprout, MapPin, Coins, Trophy } from "lucide-react"

export default function Home() {
  const username = "Alex"
  const leaderboardPosition = 6
  const totalUsers = 156

  const myPlants = [
    {
      id: 1,
      name: "Onion",
      type: "Vegetable",
      image: "/onion-plant-growing-in-soil.jpg",
      health: "Healthy",
      nextCare: "Water tomorrow",
    },
    {
      id: 2,
      name: "Chive",
      type: "Herb",
      image: "/chive-herb-plant-green.jpg",
      health: "Healthy",
      nextCare: "Fertilize in 3 days",
    },
    {
      id: 3,
      name: "Tomato",
      type: "Vegetable",
      image: "/tomato-plant-with-red-tomatoes.jpg",
      health: "Needs attention",
      nextCare: "Water today",
    },
  ]

  const myForests = [
    {
      id: 1,
      name: "Kitchen Garden",
      plantCount: 8,
      image: "/kitchen-garden-with-vegetables-and-herbs.jpg",
    },
    {
      id: 2,
      name: "Herb Corner",
      plantCount: 5,
      image: "/herb-garden-with-various-herbs.jpg",
    },
  ]

  const upcomingEvents = [
    {
      id: 1,
      title: "Spring Planting Workshop",
      date: "March 15, 2025",
      time: "10:00 AM",
      image: "/people-planting-trees-in-community-garden.jpg",
      location: "Community Garden, North Field",
      ec: 0.5,
    },
    {
      id: 2,
      title: "Permaculture Tour",
      date: "March 22, 2025",
      time: "2:00 PM",
      image: "/forest-garden-tour-with-people-walking.jpg",
      location: "Main Food Forest Trail",
      ec: 0.3,
    },
    {
      id: 3,
      title: "Harvest Festival",
      date: "April 5, 2025",
      time: "11:00 AM",
      image: "/harvest-festival-with-fresh-produce.jpg",
      location: "Central Pavilion",
      ec: 0.5,
    },
  ]

  return (
    <div className="min-h-screen">
      <section className="border-b bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-2">Home</h1>
              <p className="text-xl text-muted-foreground">Welcome back, {username}!</p>
            </div>
            <div className="flex items-center gap-2 px-4 py-3 bg-background border rounded-lg">
              <Trophy className="w-5 h-5 text-amber-500" />
              <div className="text-sm">
                <p className="font-semibold">Ranked #{leaderboardPosition}</p>
                <p className="text-muted-foreground">of {totalUsers} gardeners</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Plants */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2 flex items-center gap-3">
                <Sprout className="w-8 h-8 text-primary" />
                My Plants
              </h2>
              <p className="text-muted-foreground">Your personal plant collection</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/my-forest">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {myPlants.map((plant) => (
              <Card key={plant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square relative bg-muted">
                  <img
                    src={plant.image || "/placeholder.svg"}
                    alt={plant.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{plant.name}</CardTitle>
                  <CardDescription>{plant.type}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Status:</span>
                      <span className={plant.health === "Healthy" ? "text-green-600" : "text-amber-600"}>
                        {plant.health}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Next care:</span>
                      <span>{plant.nextCare}</span>
                    </div>
                  </div>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href={`/my-forest/${plant.id}`}>View Details</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* My Forests */}
      <section className="py-12 sm:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2 flex items-center gap-3">
                <Leaf className="w-8 h-8 text-primary" />
                My Forests
              </h2>
              <p className="text-muted-foreground">Your plant collections and gardens</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/my-forest">
                Manage
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {myForests.map((forest) => (
              <Card key={forest.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative bg-muted">
                  <img
                    src={forest.image || "/placeholder.svg"}
                    alt={forest.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{forest.name}</CardTitle>
                  <CardDescription>{forest.plantCount} plants</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href="/my-forest">View Collection</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2 flex items-center gap-3">
                <Calendar className="w-8 h-8 text-primary" />
                Upcoming Events
              </h2>
              <p className="text-muted-foreground">Join our upcoming workshops and community gatherings</p>
            </div>
            <Button asChild variant="outline">
              <Link href="/events">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative bg-muted">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-balance">{event.title}</CardTitle>
                  <CardDescription>
                    <div className="flex flex-col gap-1 mt-2">
                      <span className="font-medium text-foreground">{event.date}</span>
                      <span>{event.time}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-medium text-primary">
                      <Coins className="w-4 h-4" />
                      <span>Earn {event.ec} EC</span>
                    </div>
                  </div>
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href={`/events/${event.id}`}>View Details</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
