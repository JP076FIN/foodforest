"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Calendar, MapPin, Clock, Users, Coins } from "lucide-react"
import { EventRegistrationForm } from "@/components/event-registration-form"

const eventsData: Record<string, any> = {
  "1": {
    id: 1,
    title: "Spring Planting Workshop",
    date: "08/04/2025",
    times: ["10:00 AM - 12:00 PM", "1:00 PM - 3:00 PM"],
    location: "Main Garden Area",
    description:
      "Join us for a hands-on workshop where you'll learn the fundamentals of planting in a food forest system. We'll cover site selection, companion planting, and proper planting techniques for fruit trees and perennial vegetables.",
    spots: 12,
    image: "/people-planting-trees-in-garden-workshop.jpg",
    ec: 0.5,
    details: [
      "Learn proper planting techniques for fruit trees",
      "Understand companion planting principles",
      "Get hands-on experience with real plantings",
      "Take home planting guides and resources",
    ],
  },
  "2": {
    id: 2,
    title: "Permaculture Design Tour",
    date: "03/22/2025",
    times: ["9:00 AM - 12:00 PM"],
    location: "Forest Trail",
    description:
      "Take a guided tour through our established food forest and learn about permaculture design principles in action. See how different layers work together to create a productive ecosystem.",
    spots: 20,
    image: "/forest-garden-tour-with-people-walking.jpg",
    ec: 0.3,
    details: [
      "Explore all seven layers of the food forest",
      "Learn about water management systems",
      "Understand guild planting strategies",
      "Q&A with experienced permaculture designers",
    ],
  },
  "3": {
    id: 3,
    title: "Harvest Festival",
    date: "09/15/2025",
    times: ["2:00 PM - 6:00 PM"],
    location: "Community Garden",
    description:
      "Celebrate the abundance of the harvest season with our community. Enjoy fresh produce, learn preservation techniques, and share in the bounty of the food forest.",
    spots: 50,
    image: "/harvest-festival-with-fresh-produce.jpg",
    ec: 0.5,
    details: [
      "Sample fresh produce from the food forest",
      "Learn food preservation techniques",
      "Participate in harvest activities",
      "Enjoy live music and community gathering",
    ],
  },
  "4": {
    id: 4,
    title: "Composting Workshop",
    date: "04/10/2025",
    times: ["10:00 AM - 1:00 PM", "2:00 PM - 5:00 PM"],
    location: "Composting Area",
    description:
      "Learn the art and science of composting to create nutrient-rich soil for your food forest. We'll cover different composting methods, troubleshooting, and how to use finished compost.",
    spots: 15,
    image: "/composting-demonstration.jpg",
    ec: 0.4,
    details: [
      "Understand composting basics and methods",
      "Learn what to compost and what to avoid",
      "Troubleshoot common composting problems",
      "Build your own compost bin",
    ],
  },
  "5": {
    id: 5,
    title: "Pruning Techniques",
    date: "02/28/2025",
    times: ["9:00 AM - 12:00 PM"],
    location: "Orchard Area",
    description:
      "Master the essential skill of pruning fruit trees and berry bushes. Learn proper techniques to promote healthy growth, increase yields, and maintain tree structure.",
    spots: 10,
    image: "/pruning-fruit-trees-workshop.jpg",
    ec: 0.3,
    details: [
      "Learn proper pruning cuts and timing",
      "Understand tree structure and growth patterns",
      "Practice on real fruit trees",
      "Get personalized pruning advice",
    ],
  },
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = eventsData[id] || eventsData["1"]

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/events">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Events
          </Link>
        </Button>

        {/* Event Header */}
        <div className="mb-8">
          <div className="aspect-video relative bg-muted rounded-lg overflow-hidden mb-6">
            <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-full object-cover" />
          </div>

          <h1 className="text-4xl font-bold mb-4">{event.title}</h1>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-medium">{event.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Time</p>
                <p className="font-medium">{event.times[0]}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">{event.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-primary flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Availability</p>
                <p className="font-medium">{event.spots} spots left</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Coins className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Earn</p>
                <p className="font-medium text-amber-600">{event.ec} EC</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Event Details */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>About This Event</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-6">{event.description}</p>

                <h3 className="font-semibold mb-3">What You'll Learn:</h3>
                <ul className="space-y-2">
                  {event.details.map((detail: string, index: number) => (
                    <li key={index} className="flex gap-3">
                      <span className="flex-shrink-0 w-5 h-5 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xs font-medium mt-0.5">
                        ✓
                      </span>
                      <span className="text-muted-foreground">{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Registration Form - Client Component */}
          <div className="lg:col-span-1">
            <EventRegistrationForm event={event} />
          </div>
        </div>
      </div>
    </div>
  )
}
