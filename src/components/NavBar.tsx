import { Link, NavLink } from 'react-router-dom'

const Navbar: React.FC = () => {
  const linkClass =
    'text-white hover:text-yellow-300 transition-colors duration-200 text-lg px-3 py-2'

  return (
    <nav className="bg-gradient-to-r from-black via-zinc-800 to-black shadow-md py-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-6">
        <Link to="/" className="text-2xl font-bold text-yellow-400 tracking-wide">
          🪄 PotterVerse Wiki
        </Link>
        <div className="flex items-center space-x-4">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/characters" className={linkClass}>
            Characters
          </NavLink>
          <NavLink to="/houses" className={linkClass}>
            Houses
          </NavLink>
          <NavLink to="/staff" className={linkClass}>
            Staff
          </NavLink>
          <NavLink to="/spells" className={linkClass}>
            Spells
          </NavLink>
          <NavLink to="/soulmate" className={linkClass}>
            Soulmate Match
          </NavLink>
          <NavLink to="/duel" className={linkClass}>
            Spell Duel
          </NavLink>
          <NavLink to="/search" className={linkClass}>
            Search
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar