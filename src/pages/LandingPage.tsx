import { motion } from "motion/react"
import { Button } from "@/src/components/ui/button"
import { 
  Users, 
  Zap, 
  TrendingUp, 
  Map, 
  Trophy, 
  CheckCircle2, 
  ArrowRight,
  GraduationCap,
  BookOpen,
  MessageSquare,
  Sparkles
} from "lucide-react"
import { Link } from "react-router-dom"

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 bg-background/80 backdrop-blur-md z-50">
        <Link to="/" className="flex items-center justify-center gap-2 font-bold text-xl text-primary">
          <GraduationCap className="h-6 w-6" />
          <span>SahaAcharya</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link to="/dashboard" className="text-sm font-medium hover:text-primary transition-colors">Dashboard</Link>
          <Link to="/matches" className="text-sm font-medium hover:text-primary transition-colors">Find Matches</Link>
          <Link to="/roadmap" className="text-sm font-medium hover:text-primary transition-colors">Roadmap</Link>
          <Button variant="default" size="sm" asChild>
            <Link to="/login">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-primary/5 to-background">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-2"
              >
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Unlock Your Potential. <br />
                  <span className="text-primary">Share Your Skills.</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  SahaAcharya is a peer-to-peer learning platform where you can teach what you know and learn what you need, all within a supportive and gamified environment.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-x-4"
              >
                <Button size="lg" className="px-8" asChild>
                  <Link to="/login">Join 1,000+ Students <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 border-t">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Why Students Love SahaAcharya</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our platform is designed specifically for college students who want to maximize their learning potential through collaboration.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Users className="h-10 w-10 text-primary" />}
                title="Peer Learning"
                description="Connect with fellow students who have the skills you want to learn and vice versa."
              />
              <FeatureCard 
                icon={<Sparkles className="h-10 w-10 text-primary" />}
                title="AI Matching"
                description="Our smart algorithms match you with the most compatible learning partners based on your goals."
              />
              <FeatureCard 
                icon={<Trophy className="h-10 w-10 text-primary" />}
                title="Gamified Growth"
                description="Earn points, badges, and rewards as you contribute to the community and master new skills."
              />
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Simple Steps to Start Learning</h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Our platform makes it easy to connect with peers and exchange knowledge.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
              <Step 
                number="1"
                title="Create Your Profile"
                description="Sign up and list the skills you can teach and the ones you want to learn."
              />
              <Step 
                number="2"
                title="Match with Peers"
                description="Our AI matches you with students who complement your skill set."
              />
              <Step 
                number="3"
                title="Exchange Knowledge"
                description="Schedule sessions, track progress, and earn rewards as you learn and teach."
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 border-t">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <StatCard value="1000+" label="Active Students" />
              <StatCard value="500+" label="Skills Exchanged" />
              <StatCard value="50+" label="Universities" />
              <StatCard value="4.8/5" label="User Rating" />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Ready to Level Up Your Skills?</h2>
              <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl">
                Join a vibrant community of learners and teachers. It's free, fun, and fulfilling!
              </p>
              <Button size="lg" variant="secondary" className="px-8" asChild>
                <Link to="/login">Get Started Now</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-12 border-t bg-background">
        <div className="container px-4 md:px-6 mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-bold text-xl text-primary">
              <GraduationCap className="h-6 w-6" />
              <span>SahaAcharya</span>
            </div>
            <p className="text-sm text-muted-foreground">
              The ultimate peer-to-peer learning platform for college students.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/dashboard" className="hover:text-primary">Dashboard</Link></li>
              <li><Link to="/matches" className="hover:text-primary">Find Matches</Link></li>
              <li><Link to="/roadmap" className="hover:text-primary">Learning Roadmap</Link></li>
              <li><Link to="/leaderboard" className="hover:text-primary">Leaderboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="#" className="hover:text-primary">Help Center</Link></li>
              <li><Link to="#" className="hover:text-primary">Community Guidelines</Link></li>
              <li><Link to="#" className="hover:text-primary">Success Stories</Link></li>
              <li><Link to="#" className="hover:text-primary">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="#" className="hover:text-primary">Terms of Service</Link></li>
              <li><Link to="#" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-primary">Cookie Policy</Link></li>
              <li><Link to="#" className="hover:text-primary">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        <div className="container px-4 md:px-6 mx-auto mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} SahaAcharya. All rights reserved.</p>
          <p className="mt-2">Made with 💜 for college students</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="flex flex-col items-center p-6 bg-background rounded-xl border shadow-sm"
    >
      <div className="mb-4 p-3 bg-primary/10 rounded-full">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-center text-muted-foreground">{description}</p>
    </motion.div>
  )
}

function Step({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <div className="flex flex-col items-center text-center space-y-4 relative z-10">
      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold shadow-lg">
        {number}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}

function StatCard({ value, label }: { value: string, label: string }) {
  return (
    <div className="space-y-2">
      <div className="text-4xl font-bold text-primary">{value}</div>
      <div className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{label}</div>
    </div>
  )
}
