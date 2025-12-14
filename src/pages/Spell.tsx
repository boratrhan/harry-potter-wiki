import { useEffect, useState } from 'react'
import { fetchSpells } from '../services/spell.service'
import type { Spell } from '@/types/Spell'

const SpellP: React.FC = () => {
  const [spells, setSpells] = useState<Spell[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetchSpells()
      .then(data => {
        setSpells(data)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  return (
    <section className="p-6 text-white">
      <h1 className="text-3xl font-bold mb-6">Spellbook</h1>

      {loading && <p>Loading spells...</p>}
      {error && <p className="text-red-500">Failed to load spells.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {spells.map(spell => (
          <div
            key={spell.id}
            className="bg-zinc-800 p-5 rounded-lg shadow-md hover:scale-105 transition-transform"
          >
            <h2 className="text-xl font-semibold mb-2">{spell.name}</h2>
            <p className="text-gray-300 text-sm">{spell.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SpellP