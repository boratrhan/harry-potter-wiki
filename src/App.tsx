import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/NavBar'
import Home from './pages/Home'
import Characters from './pages/Characters'
import Houses from './pages/Houses'
import Staff from './pages/Staff'
import Soulmate from './pages/Soulmate'
import Duel from './pages/Duel'
import Search from './pages/Search'
import CharacterDetail from './pages/CharacterDetail'
import HouseDetail from './pages/HouseDetail'
import SpellP from './pages/Spell'

const App = () => {
  return (
    <Router>
      <Navbar />
      <main className="min-h-screen bg-zinc-900 text-white p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/characters/:id" element={<CharacterDetail />} />
          <Route path="/houses" element={<Houses />} />
          <Route path="/houses/:name" element={<HouseDetail />} />
          <Route path="/staff" element={<Staff />} />
          <Route path="/spells" element={<SpellP />} />
          <Route path="/soulmate" element={<Soulmate />} />
          <Route path="/duel" element={<Duel />} />
          <Route path="/search" element={<Search />} />
        </Routes>
      </main>
    </Router>
  )
}

export default App