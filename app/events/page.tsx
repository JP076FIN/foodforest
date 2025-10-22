import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, MapPin, Clock, Users, Coins } from "lucide-react"

const events = [
  {
    id: 1,
    title: "Spring Planting Workshop",
    date: "March 15, 2025",
    time: "10:00 AM - 2:00 PM",
    location: "Main Garden Area",
    description: "Learn how to plant fruit trees and companion plants in a food forest system.",
    spots: 12,
    image: "/people-planting-trees-workshop.jpg",
    ec: 0.5,
  },
  {
    id: 2,
    title: "Permaculture Design Tour",
    date: "March 22, 2025",
    time: "9:00 AM - 12:00 PM",
    location: "Forest Trail",
    description: "Guided tour through our established food forest showcasing design principles.",
    spots: 20,
    image: "/forest-garden-tour-people-walking.jpg",
    ec: 0.3,
  },
  {
    id: 3,
    title: "Harvest Festival",
    date: "April 5, 2025",
    time: "11:00 AM - 4:00 PM",
    location: "Community Kitchen",
    description: "Celebrate the harvest season with food, music, and community gathering.",
    spots: 50,
    image: "/harvest-festival-fresh-produce.jpg",
    ec: 0.5,
  },
  {
    id: 4,
    title: "Composting Basics",
    date: "April 12, 2025",
    time: "1:00 PM - 3:00 PM",
    location: "Compost Area",
    description: "Learn the fundamentals of composting and soil building for your food forest.",
    spots: 15,
    image: "/composting-demonstration-garden.jpg",
    ec: 0.4,
  },
  {
    id: 5,
    title: "Pruning Workshop",
    date: "April 19, 2025",
    time: "10:00 AM - 1:00 PM",
    location: "Orchard",
    description: "Master the art of pruning fruit trees for optimal health and production.",
    spots: 10,
    image: "/pruning-fruit-trees-workshop.jpg",
    ec: 0.4,
  },
]

export default function EventsPage() {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Events</h1>
          <p className="text-muted-foreground">Join our upcoming workshops and community gatherings</p>
        </div>

        <div className="space-y-6">
          {events.map((event) => (
            <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-1 aspect-video md:aspect-square relative bg-muted">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-2 p-6">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-2xl mb-2">{event.title}</CardTitle>
                    <CardDescription className="text-base">{event.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="p-0">
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="w-5 h-5 text-primary flex-shrink-0" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Users className="w-5 h-5 text-primary flex-shrink-0" />
                        <span>{event.spots} spots available</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Coins className="w-5 h-5 text-amber-500 flex-shrink-0" />
                        <span className="font-semibold text-amber-600">{event.ec} EC</span>
                      </div>
                    </div>

                    <Button asChild className="w-full sm:w-auto">
                      <Link href={`/events/${event.id}`}>View Details & Register</Link>
                    </Button>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
