/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import LandingPage from "./pages/LandingPage"
import Dashboard from "./pages/Dashboard"
import LoginPage from "./pages/LoginPage"
import FindMatches from "./pages/FindMatches"
import LearningRoadmap from "./pages/LearningRoadmap"
import Leaderboard from "./pages/Leaderboard"

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/matches" element={<FindMatches />} />
        <Route path="/roadmap" element={<LearningRoadmap />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
      </Routes>
    </Router>
  )
}






