import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { Character } from '../types/Characters'
import { fetchCharactersByHouse } from '../services/house.service'

const HouseDetail = () => {
  const { name } = useParams()
  const [characters, setCharacters] = useState<Character[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!name) return

    fetchCharactersByHouse(name)
      .then(data => {
        setCharacters(data)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [name])

  return (
    <section className="p-6 text-white">
      <h1 className="text-3xl font-bold mb-4 capitalize">{name} Members</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">Failed to load house characters.</p>}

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
            <p className="text-sm text-gray-400">{char.house}</p>
            <p className="text-xs italic">{char.actor}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default HouseDetail