import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Calendar, ArrowLeft } from "lucide-react"

const usersData: Record<string, any> = {
  ida: {
    username: "Ida",
    joinDate: "October 2024",
    bio: "Food forest enthusiast and permaculture designer. Love sharing knowledge with the community!",
    stats: {
      plants: 45,
      badges: 12,
      points: 2450,
      eventsAttended: 8,
    },
    badges: [
      { id: 1, name: "Be Committed", icon: "🌱" },
      { id: 2, name: "Be Tolerant", icon: "🤝" },
      { id: 3, name: "Be Curious", icon: "🔍" },
      { id: 4, name: "Green Thumb", icon: "👍" },
      { id: 5, name: "Community Leader", icon: "👑" },
      { id: 6, name: "Harvest Master", icon: "🌾" },
    ],
    isPublic: true,
  },
  kaloyan: {
    username: "Kaloyan",
    joinDate: "November 2024",
    bio: "Building a sustainable food forest in my backyard. Always learning and experimenting!",
    stats: {
      plants: 38,
      badges: 10,
      points: 2180,
      eventsAttended: 7,
    },
    badges: [
      { id: 1, name: "Be Committed", icon: "🌱" },
      { id: 2, name: "Be Tolerant", icon: "🤝" },
      { id: 3, name: "Plant Parent", icon: "🌿" },
      { id: 4, name: "Event Enthusiast", icon: "🎉" },
    ],
    isPublic: true,
  },
}

export default async function PublicProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params
  const user = usersData[username.toLowerCase()] || usersData.ida

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/leaderboard">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Leaderboard
          </Link>
        </Button>

        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">{user.username[0]}</span>
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-1">{user.username}</h1>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  Joined {user.joinDate}
                </p>
              </div>
            </div>

            {user.bio && (
              <div className="mb-6">
                <p className="text-muted-foreground leading-relaxed">{user.bio}</p>
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">{user.stats.plants}</p>
                <p className="text-sm text-muted-foreground">Plants</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">{user.stats.badges}</p>
                <p className="text-sm text-muted-foreground">Badges</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">{user.stats.points}</p>
                <p className="text-sm text-muted-foreground">Points</p>
              </div>
              <div className="text-center p-4 bg-muted/50 rounded-lg">
                <p className="text-2xl font-bold text-primary">{user.stats.eventsAttended}</p>
                <p className="text-sm text-muted-foreground">Events</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Badges */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Badges ({user.badges.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
              {user.badges.map((badge: any) => (
                <div key={badge.id} className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-2xl">{badge.icon}</span>
                  </div>
                  <p className="text-xs font-medium">{badge.name}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
