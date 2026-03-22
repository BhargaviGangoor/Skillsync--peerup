import { Link } from "react-router-dom"
import { GraduationCap } from "lucide-react"
import { Button } from "./ui/button"

export default function Navbar() {
  return (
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
          <Link to="/login">Login</Link>
        </Button>
      </nav>
    </header>
  )
}
