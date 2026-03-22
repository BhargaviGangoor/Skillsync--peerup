import { motion } from "motion/react"
import Navbar from "@/src/components/Navbar"
import { 
  BookOpen, 
  Users, 
  Trophy, 
  Clock, 
  ArrowUpRight,
  CheckCircle2,
  Calendar
} from "lucide-react"
import { Button } from "@/src/components/ui/button"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts'

const data = [
  { name: 'Mon', hours: 2 },
  { name: 'Tue', hours: 4 },
  { name: 'Wed', hours: 1 },
  { name: 'Thu', hours: 5 },
  { name: 'Fri', hours: 3 },
  { name: 'Sat', hours: 6 },
  { name: 'Sun', hours: 4 },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, Learner!</h1>
            <p className="text-muted-foreground">Here's what's happening with your learning journey today.</p>
          </div>
          <Button className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Schedule Session
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Learning Hours" 
            value="25.5" 
            subValue="+2.5 this week" 
            icon={<Clock className="h-5 w-5 text-blue-500" />} 
          />
          <StatCard 
            title="Skills Mastered" 
            value="12" 
            subValue="3 in progress" 
            icon={<CheckCircle2 className="h-5 w-5 text-green-500" />} 
          />
          <StatCard 
            title="Peer Connections" 
            value="48" 
            subValue="5 new matches" 
            icon={<Users className="h-5 w-5 text-purple-500" />} 
          />
          <StatCard 
            title="Reputation Score" 
            value="980" 
            subValue="Top 5% this month" 
            icon={<Trophy className="h-5 w-5 text-yellow-500" />} 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Activity Chart */}
          <div className="lg:col-span-2 bg-background p-6 rounded-xl border shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Learning Activity</h3>
              <select className="text-sm border rounded-md px-2 py-1 bg-muted/50">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="hours" fill="hsl(var(--color-primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div className="bg-background p-6 rounded-xl border shadow-sm">
            <h3 className="font-bold text-lg mb-6">Upcoming Sessions</h3>
            <div className="space-y-4">
              <SessionItem 
                title="Advanced React Patterns" 
                time="Today, 4:00 PM" 
                withUser="Alex Johnson" 
                type="Teaching"
              />
              <SessionItem 
                title="Data Structures & Algos" 
                time="Tomorrow, 10:00 AM" 
                withUser="Sarah Chen" 
                type="Learning"
              />
              <SessionItem 
                title="UI/UX Design Basics" 
                time="Mar 24, 2:00 PM" 
                withUser="Mike Ross" 
                type="Learning"
              />
            </div>
            <Button variant="outline" className="w-full mt-6">View All Sessions</Button>
          </div>
        </div>

        {/* Recommended Matches */}
        <div className="mt-8">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-xl">Recommended Matches</h3>
            <Button variant="link" className="text-primary">See all matches <ArrowUpRight className="ml-1 h-4 w-4" /></Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MatchCard 
              name="Emily Watson" 
              university="Stanford University" 
              teaches="Python, Machine Learning" 
              wants="React, Node.js"
            />
            <MatchCard 
              name="David Kim" 
              university="MIT" 
              teaches="Graphic Design, Figma" 
              wants="Python, SQL"
            />
            <MatchCard 
              name="Priya Sharma" 
              university="IIT Delhi" 
              teaches="Algorithms, Java" 
              wants="UI/UX, Product Management"
            />
          </div>
        </div>
      </main>
    </div>
  )
}

function StatCard({ title, value, subValue, icon }: { title: string, value: string, subValue: string, icon: React.ReactNode }) {
  return (
    <div className="bg-background p-6 rounded-xl border shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-muted rounded-lg">{icon}</div>
        <span className="text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-full">{subValue}</span>
      </div>
      <h4 className="text-sm font-medium text-muted-foreground mb-1">{title}</h4>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  )
}

function SessionItem({ title, time, withUser, type }: { title: string, time: string, withUser: string, type: 'Teaching' | 'Learning' }) {
  return (
    <div className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer border border-transparent hover:border-border">
      <div className={`w-2 h-12 rounded-full ${type === 'Teaching' ? 'bg-blue-500' : 'bg-purple-500'}`} />
      <div className="flex-1">
        <h5 className="font-semibold text-sm">{title}</h5>
        <p className="text-xs text-muted-foreground">{time} • with {withUser}</p>
        <span className={`text-[10px] font-bold uppercase tracking-wider ${type === 'Teaching' ? 'text-blue-500' : 'text-purple-500'}`}>
          {type}
        </span >
      </div>
    </div>
  )
}

function MatchCard({ name, university, teaches, wants }: { name: string, university: string, teaches: string, wants: string }) {
  return (
    <div className="bg-background p-6 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold">{name}</h4>
          <p className="text-xs text-muted-foreground">{university}</p>
        </div>
      </div>
      <div className="space-y-3 mb-6">
        <div>
          <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1 tracking-wider">Teaches</p>
          <p className="text-sm">{teaches}</p>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1 tracking-wider">Wants to learn</p>
          <p className="text-sm">{wants}</p>
        </div>
      </div>
      <Button className="w-full" variant="outline">Connect</Button>
    </div>
  )
}
