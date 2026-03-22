import { useState } from "react"
import { motion } from "motion/react"
import Navbar from "@/src/components/Navbar"
import { 
  Search, 
  Filter, 
  Sparkles, 
  MapPin, 
  BookOpen, 
  MessageSquare,
  CheckCircle2
} from "lucide-react"
import { Button } from "@/src/components/ui/button"

const MOCK_MATCHES = [
  {
    id: 1,
    name: "Alex Johnson",
    university: "MIT",
    teaches: ["React", "TypeScript", "Node.js"],
    wants: ["Python", "Machine Learning"],
    compatibility: 95,
    avatar: "A"
  },
  {
    id: 2,
    name: "Sarah Chen",
    university: "Stanford University",
    teaches: ["Python", "Data Science", "SQL"],
    wants: ["UI/UX Design", "Figma"],
    compatibility: 88,
    avatar: "S"
  },
  {
    id: 3,
    name: "Mike Ross",
    university: "Harvard University",
    teaches: ["UI/UX Design", "Product Management"],
    wants: ["React", "Web Development"],
    compatibility: 82,
    avatar: "M"
  },
  {
    id: 4,
    name: "Priya Sharma",
    university: "IIT Delhi",
    teaches: ["Algorithms", "Java", "C++"],
    wants: ["React", "Mobile Development"],
    compatibility: 79,
    avatar: "P"
  },
  {
    id: 5,
    name: "James Wilson",
    university: "Oxford University",
    teaches: ["Economics", "Game Theory"],
    wants: ["Python", "Data Analysis"],
    compatibility: 75,
    avatar: "J"
  },
  {
    id: 6,
    name: "Elena Rodriguez",
    university: "UC Berkeley",
    teaches: ["Mobile Development", "Swift", "Kotlin"],
    wants: ["Backend Development", "Go"],
    compatibility: 72,
    avatar: "E"
  }
]

export default function FindMatches() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold">Find Your Learning Partner</h1>
            <p className="text-muted-foreground">Our AI matches you with peers based on your skills and goals.</p>
          </div>
          <div className="flex items-center gap-2 p-1 bg-primary/10 rounded-lg border border-primary/20">
            <Sparkles className="h-4 w-4 text-primary ml-2" />
            <span className="text-sm font-bold text-primary mr-2">AI Matching Active</span>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by skill, university, or name..." 
              className="w-full h-11 pl-10 pr-4 rounded-xl border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="h-11 rounded-xl flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Matches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_MATCHES.map((match) => (
            <motion.div 
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              className="bg-background p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-2xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {match.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{match.name}</h3>
                    <div className="flex items-center text-xs text-muted-foreground gap-1">
                      <MapPin className="h-3 w-3" />
                      {match.university}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full mb-1">
                    {match.compatibility}% Match
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-[10px] font-bold uppercase text-muted-foreground mb-2 tracking-wider flex items-center gap-1">
                    <BookOpen className="h-3 w-3" /> Can Teach
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {match.teaches.map((skill) => (
                      <span key={skill} className="text-xs bg-muted px-2 py-1 rounded-md font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-muted-foreground mb-2 tracking-wider flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Wants to Learn
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {match.wants.map((skill) => (
                      <span key={skill} className="text-xs bg-primary/5 text-primary px-2 py-1 rounded-md font-medium border border-primary/10">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button className="flex-1 rounded-xl">Connect</Button>
                <Button variant="outline" size="icon" className="rounded-xl">
                  <MessageSquare className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-12 flex justify-center">
          <Button variant="ghost" className="text-muted-foreground">
            Load more matches...
          </Button>
        </div>
      </main>
    </div>
  )
}
