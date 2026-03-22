import { motion } from "motion/react"
import Navbar from "@/src/components/Navbar"
import { 
  Trophy, 
  Medal, 
  Star, 
  TrendingUp, 
  Users, 
  Award,
  Crown
} from "lucide-react"
import { Button } from "@/src/components/ui/button"

const TOP_USERS = [
  { rank: 1, name: "Alex Johnson", points: 12450, university: "MIT", avatar: "A", trend: "up" },
  { rank: 2, name: "Sarah Chen", points: 11200, university: "Stanford", avatar: "S", trend: "up" },
  { rank: 3, name: "Mike Ross", points: 10850, university: "Harvard", avatar: "M", trend: "down" },
  { rank: 4, name: "Priya Sharma", points: 9400, university: "IIT Delhi", avatar: "P", trend: "up" },
  { rank: 5, name: "David Kim", points: 8900, university: "MIT", avatar: "D", trend: "up" },
  { rank: 6, name: "Elena Rodriguez", points: 8200, university: "UC Berkeley", avatar: "E", trend: "down" },
  { rank: 7, name: "James Wilson", points: 7800, university: "Oxford", avatar: "J", trend: "up" },
  { rank: 8, name: "Sophie Martin", points: 7400, university: "Sorbonne", avatar: "S", trend: "up" },
]

export default function Leaderboard() {
  return (
    <div className="min-h-screen bg-muted/30 pb-20">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Community Leaderboard</h1>
            <p className="text-muted-foreground">Celebrate the top contributors and learners in our community.</p>
          </div>
          <div className="flex items-center gap-2 p-1 bg-yellow-500/10 rounded-lg border border-yellow-500/20">
            <Trophy className="h-4 w-4 text-yellow-500 ml-2" />
            <span className="text-sm font-bold text-yellow-500 mr-2">Season 4 Active</span>
          </div>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 items-end">
          {/* Rank 2 */}
          <PodiumCard 
            user={TOP_USERS[1]} 
            rank={2} 
            height="h-48" 
            color="bg-slate-300" 
            icon={<Medal className="h-8 w-8 text-slate-500" />} 
          />
          {/* Rank 1 */}
          <PodiumCard 
            user={TOP_USERS[0]} 
            rank={1} 
            height="h-64" 
            color="bg-yellow-400" 
            icon={<Crown className="h-12 w-12 text-yellow-600" />} 
            isMain
          />
          {/* Rank 3 */}
          <PodiumCard 
            user={TOP_USERS[2]} 
            rank={3} 
            height="h-40" 
            color="bg-amber-600" 
            icon={<Award className="h-8 w-8 text-amber-800" />} 
          />
        </div>

        {/* Full List */}
        <div className="bg-background rounded-3xl border shadow-xl overflow-hidden">
          <div className="p-6 border-b bg-muted/50 flex justify-between items-center">
            <h3 className="font-bold">Global Rankings</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-xl">This Week</Button>
              <Button variant="ghost" size="sm" className="rounded-xl">All Time</Button>
            </div>
          </div>
          <div className="divide-y">
            {TOP_USERS.map((user, index) => (
              <motion.div 
                key={user.rank}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 flex items-center gap-4 hover:bg-muted/30 transition-colors"
              >
                <div className="w-8 text-center font-bold text-muted-foreground">
                  {user.rank}
                </div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {user.avatar}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold">{user.name}</h4>
                  <p className="text-xs text-muted-foreground">{user.university}</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">{user.points.toLocaleString()}</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Points</div>
                </div>
                <div className={`w-8 flex justify-center ${user.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                  <TrendingUp className={`h-4 w-4 ${user.trend === 'down' ? 'rotate-180' : ''}`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

function PodiumCard({ user, rank, height, color, icon, isMain }: { user: any, rank: number, height: string, color: string, icon: React.ReactNode, isMain?: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center"
    >
      <div className="mb-4 relative">
        <div className={`w-20 h-20 rounded-full bg-primary/10 border-4 border-background shadow-xl flex items-center justify-center text-primary font-bold text-3xl ${isMain ? 'w-24 h-24 text-4xl' : ''}`}>
          {user.avatar}
        </div>
        <div className={`absolute -bottom-2 -right-2 w-10 h-10 rounded-full ${color} border-4 border-background flex items-center justify-center shadow-lg`}>
          <span className="font-bold text-sm">{rank}</span>
        </div>
      </div>
      <div className="text-center mb-4">
        <h3 className="font-bold text-lg">{user.name}</h3>
        <p className="text-xs text-muted-foreground">{user.university}</p>
      </div>
      <div className={`w-full ${height} ${color} rounded-t-3xl shadow-2xl flex flex-col items-center justify-center gap-2 relative overflow-hidden`}>
        <div className="absolute inset-0 bg-white/10 opacity-50" />
        <div className="relative z-10 flex flex-col items-center">
          {icon}
          <div className="font-bold text-2xl mt-2">{user.points.toLocaleString()}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest opacity-70">Points</div>
        </div>
      </div>
    </motion.div>
  )
}
