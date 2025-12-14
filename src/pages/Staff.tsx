import { useEffect, useState } from 'react'
import { fetchStaff } from '../services/staff.service'
import type { Character } from '../types/Characters'
import { Link } from 'react-router-dom'

const Staff: React.FC = () => {
  const [staff, setStaff] = useState<Character[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchStaff()
      .then(data => {
        setStaff(data)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  return (
    <section className="p-6 text-white">
      <h1 className="text-3xl font-bold mb-4">Hogwarts Staff</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">Failed to fetch staff members.</p>}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {staff.map((person) => (
          <Link
            to={`/characters/${person.id}`}
            key={person.id}
            className="bg-zinc-800 text-white rounded-xl shadow-md p-4 text-center hover:scale-105 transition-transform duration-200"
          >
            <img
              src={person.image || 'https://via.placeholder.com/150'}
              alt={person.name}
              className="w-24 h-24 object-cover rounded-full mx-auto mb-3 border-2 border-white"
            />
            <h2 className="text-lg font-semibold">{person.name}</h2>
            <p className="text-sm text-gray-400">{person.house || 'No House'}</p>
            <p className="text-xs italic">{person.actor}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Staff