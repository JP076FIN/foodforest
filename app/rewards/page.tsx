"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, Lock, CheckCircle2 } from "lucide-react"

const rewards = [
  {
    id: 1,
    title: "Be Committed",
    description: "Log plant care for 30 consecutive days",
    points: 500,
    icon: "🌱",
    unlocked: true,
    progress: 30,
    total: 30,
  },
  {
    id: 2,
    title: "Be Tolerant",
    description: "Help 5 community members with their gardens",
    points: 300,
    icon: "🤝",
    unlocked: true,
    progress: 5,
    total: 5,
  },
  {
    id: 3,
    title: "Be Curious",
    description: "Attend 10 different types of events",
    points: 400,
    icon: "🔍",
    unlocked: false,
    progress: 7,
    total: 10,
  },
  {
    id: 4,
    title: "Green Thumb",
    description: "Successfully grow 25 different plant species",
    points: 600,
    icon: "👍",
    unlocked: false,
    progress: 18,
    total: 25,
  },
  {
    id: 5,
    title: "Community Leader",
    description: "Host 3 workshops or events",
    points: 800,
    icon: "👑",
    unlocked: false,
    progress: 1,
    total: 3,
  },
  {
    id: 6,
    title: "Harvest Master",
    description: "Record 50 successful harvests",
    points: 700,
    icon: "🌾",
    unlocked: false,
    progress: 32,
    total: 50,
  },
]

export default function RewardsPage() {
  const [selectedReward, setSelectedReward] = useState<number | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)

  const unlockedRewards = rewards.filter((r) => r.unlocked)
  const lockedRewards = rewards.filter((r) => !r.unlocked)

  const handleClaimReward = (rewardId: number) => {
    setSelectedReward(rewardId)
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setSelectedReward(null)
    }, 3000)
  }

  if (showSuccess && selectedReward) {
    const reward = rewards.find((r) => r.id === selectedReward)
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="text-center py-12">
            <CardContent>
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-2">Reward Added!</h2>
              <p className="text-xl mb-4">{reward?.icon}</p>
              <p className="text-muted-foreground mb-6">The reward "{reward?.title}" has been added to your profile.</p>
              <Button onClick={() => setShowSuccess(false)}>Continue</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Rewards</h1>
          <p className="text-muted-foreground">Earn badges and achievements for your food forest journey</p>
        </div>

        {/* Stats Overview */}
        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{unlockedRewards.length}</CardTitle>
              <CardDescription>Badges Earned</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{lockedRewards.length}</CardTitle>
              <CardDescription>In Progress</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{unlockedRewards.reduce((sum, r) => sum + r.points, 0)}</CardTitle>
              <CardDescription>Total Points Earned</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Unlocked Rewards */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Award className="w-6 h-6 text-primary" />
            Your Badges
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {unlockedRewards.map((reward) => (
              <Card key={reward.id} className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-4xl">{reward.icon}</div>
                    <Badge className="bg-primary">Unlocked</Badge>
                  </div>
                  <CardTitle>{reward.title}</CardTitle>
                  <CardDescription>{reward.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">+{reward.points} points</span>
                    <Button size="sm" onClick={() => handleClaimReward(reward.id)}>
                      Add to Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Locked Rewards */}
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Lock className="w-6 h-6 text-muted-foreground" />
            Available Rewards
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {lockedRewards.map((reward) => (
              <Card key={reward.id} className="relative overflow-hidden">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-4xl opacity-50">{reward.icon}</div>
                    <Badge variant="outline">Locked</Badge>
                  </div>
                  <CardTitle>{reward.title}</CardTitle>
                  <CardDescription>{reward.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">
                        {reward.progress}/{reward.total}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${(reward.progress / reward.total) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">+{reward.points} points when unlocked</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
