import { useEffect, useState } from 'react'
import { fetchAllCharacters } from '../services/character.service'
import type { Character } from '../types/Characters'
import { Link } from 'react-router-dom'

const Characters: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchAllCharacters()
      .then(data => {
        setCharacters(data)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  return (
    <section className="p-4">
      <h1 className="text-3xl font-bold mb-4">Characters</h1>
      <p className="mb-6 text-gray-300">List of all magical beings in the Harry Potter universe.</p>

      {loading && <p className="text-yellow-300">Loading...</p>}
      {error && <p className="text-red-500">Failed to fetch characters. Please try again later.</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {characters.map((char) => (
          <Link
            to={`/characters/${char.id}`}
            key={char.id}
            className="bg-zinc-800 text-white rounded-xl shadow-md p-4 text-center hover:scale-105 transition-transform duration-200"
          >
            <img
              src={char.image || 'https://via.placeholder.com/150'}
              alt={char.name}
              className="w-24 h-24 object-cover rounded-full mx-auto mb-3 border-2 border-white"
            />
            <h2 className="text-lg font-semibold">{char.name}</h2>
            <p className="text-sm text-gray-400">{char.house || 'No House'}</p>
            <p className="text-xs italic">{char.actor}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Characters