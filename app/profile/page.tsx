import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Settings, Award, Leaf, Calendar } from "lucide-react"

const currentUser = {
  username: "YOU",
  email: "you@example.com",
  joinDate: "January 2025",
  bio: "Passionate about sustainable living and regenerative agriculture. Building my food forest one plant at a time.",
  stats: {
    plants: 22,
    badges: 6,
    points: 1420,
    eventsAttended: 4,
  },
  badges: [
    { id: 1, name: "Be Committed", icon: "🌱" },
    { id: 2, name: "Be Tolerant", icon: "🤝" },
    { id: 3, name: "Early Adopter", icon: "⭐" },
    { id: 4, name: "Plant Parent", icon: "🌿" },
    { id: 5, name: "Event Enthusiast", icon: "🎉" },
    { id: 6, name: "Community Helper", icon: "💚" },
  ],
  recentActivity: [
    { date: "March 15, 2025", action: "Attended Spring Planting Workshop" },
    { date: "March 10, 2025", action: "Added Rosemary to My Forest" },
    { date: "March 5, 2025", action: "Earned 'Be Tolerant' badge" },
    { date: "February 28, 2025", action: "Logged care for 5 plants" },
  ],
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-3xl font-bold text-primary">{currentUser.username[0]}</span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-1">{currentUser.username}</h1>
                  <p className="text-muted-foreground">{currentUser.email}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                    <Calendar className="w-4 h-4" />
                    Joined {currentUser.joinDate}
                  </p>
                </div>
              </div>
              <Button asChild variant="outline">
                <Link href="/profile/settings">
                  <Settings className="w-4 h-4 mr-2" />
                  Edit Profile
                </Link>
              </Button>
            </div>

            {currentUser.bio && (
              <div className="mb-6">
                <p className="text-muted-foreground leading-relaxed">{currentUser.bio}</p>
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">{currentUser.stats.plants}</p>
                <p className="text-sm text-muted-foreground">Plants</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">{currentUser.stats.badges}</p>
                <p className="text-sm text-muted-foreground">Badges</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">{currentUser.stats.points}</p>
                <p className="text-sm text-muted-foreground">Points</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">{currentUser.stats.eventsAttended}</p>
                <p className="text-sm text-muted-foreground">Events</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Badges */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary" />
                Badges
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                {currentUser.badges.map((badge) => (
                  <div key={badge.id} className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-2xl">{badge.icon}</span>
                    </div>
                    <p className="text-xs font-medium">{badge.name}</p>
                  </div>
                ))}
              </div>
              <Button asChild variant="outline" className="w-full mt-6 bg-transparent">
                <Link href="/rewards">View All Rewards</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-primary" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentUser.recentActivity.map((activity, index) => (
                  <div key={index} className="flex gap-3 pb-4 border-b last:border-0 last:pb-0">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-3 gap-6 mt-8">
          <Button asChild variant="outline" className="h-auto py-6 flex-col gap-2 bg-transparent">
            <Link href="/my-forest">
              <Leaf className="w-6 h-6" />
              <span>My Forest</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto py-6 flex-col gap-2 bg-transparent">
            <Link href="/events">
              <Calendar className="w-6 h-6" />
              <span>Browse Events</span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto py-6 flex-col gap-2 bg-transparent">
            <Link href="/leaderboard">
              <Award className="w-6 h-6" />
              <span>Leaderboard</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
