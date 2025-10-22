import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, Crown } from "lucide-react"

const leaderboardData = [
  {
    rank: 1,
    name: "Ida",
    points: 2450,
    badges: 12,
    plantsGrown: 45,
    eventsAttended: 8,
  },
  {
    rank: 2,
    name: "Kaloyan",
    points: 2180,
    badges: 10,
    plantsGrown: 38,
    eventsAttended: 7,
  },
  {
    rank: 3,
    name: "Tim",
    points: 1950,
    badges: 9,
    plantsGrown: 32,
    eventsAttended: 6,
  },
  {
    rank: 4,
    name: "Marcia",
    points: 1720,
    badges: 8,
    plantsGrown: 28,
    eventsAttended: 5,
  },
  {
    rank: 5,
    name: "Mathis",
    points: 1580,
    badges: 7,
    plantsGrown: 25,
    eventsAttended: 5,
  },
  {
    rank: 6,
    name: "YOU",
    points: 1420,
    badges: 6,
    plantsGrown: 22,
    eventsAttended: 4,
    isCurrentUser: true,
  },
]

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="w-6 h-6 text-yellow-500" />
    case 2:
      return <Medal className="w-6 h-6 text-gray-400" />
    case 3:
      return <Award className="w-6 h-6 text-amber-600" />
    default:
      return <Trophy className="w-6 h-6 text-muted-foreground" />
  }
}

const getRankColor = (rank: number) => {
  switch (rank) {
    case 1:
      return "bg-yellow-50 border-yellow-200"
    case 2:
      return "bg-gray-50 border-gray-200"
    case 3:
      return "bg-amber-50 border-amber-200"
    default:
      return ""
  }
}

export default function LeaderboardPage() {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Leaderboard</h1>
          <p className="text-muted-foreground">See how you rank among our food forest community</p>
        </div>

        {/* Top 3 Podium */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {leaderboardData.slice(0, 3).map((user) => (
            <Card key={user.rank} className={`text-center ${getRankColor(user.rank)}`}>
              <CardHeader>
                <div className="flex justify-center mb-2">{getRankIcon(user.rank)}</div>
                <CardTitle className="text-2xl">{user.name}</CardTitle>
                <p className="text-sm text-muted-foreground">Rank #{user.rank}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <p className="text-3xl font-bold text-primary">{user.points}</p>
                    <p className="text-sm text-muted-foreground">Points</p>
                  </div>
                  <div className="flex justify-center gap-4 text-sm">
                    <div>
                      <p className="font-semibold">{user.badges}</p>
                      <p className="text-muted-foreground">Badges</p>
                    </div>
                    <div>
                      <p className="font-semibold">{user.plantsGrown}</p>
                      <p className="text-muted-foreground">Plants</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Full Leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle>Full Rankings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaderboardData.map((user) => (
                <div
                  key={user.rank}
                  className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
                    user.isCurrentUser ? "bg-primary/5 border-primary" : "bg-card hover:bg-muted/50"
                  }`}
                >
                  <div className="flex-shrink-0 w-12 text-center">
                    <span className="text-2xl font-bold text-muted-foreground">#{user.rank}</span>
                  </div>

                  <div className="flex-shrink-0">{getRankIcon(user.rank)}</div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-lg">{user.name}</p>
                      {user.isCurrentUser && <Badge variant="secondary">You</Badge>}
                    </div>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>{user.badges} badges</span>
                      <span>{user.plantsGrown} plants</span>
                      <span>{user.eventsAttended} events</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{user.points}</p>
                    <p className="text-sm text-muted-foreground">points</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* How to Earn Points */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>How to Earn Points</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">+50</span>
                </div>
                <div>
                  <p className="font-medium">Add a Plant</p>
                  <p className="text-sm text-muted-foreground">Track a new plant in your forest</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">+100</span>
                </div>
                <div>
                  <p className="font-medium">Attend an Event</p>
                  <p className="text-sm text-muted-foreground">Participate in workshops and tours</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">+25</span>
                </div>
                <div>
                  <p className="font-medium">Log Care Activity</p>
                  <p className="text-sm text-muted-foreground">Record watering, pruning, etc.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold">+200</span>
                </div>
                <div>
                  <p className="font-medium">Earn a Badge</p>
                  <p className="text-sm text-muted-foreground">Complete achievements and milestones</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
