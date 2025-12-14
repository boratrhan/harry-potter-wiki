import { useEffect, useState } from 'react'
import { fetchAllCharacters } from '../services/character.service'
import { fetchSpells } from '../services/spell.service'
import type { Character } from '../types/Characters'
import type { Spell } from '../types/Spell'
import { Link } from 'react-router-dom'

const Search = () => {
  const [characters, setCharacters] = useState<Character[]>([])
  const [spells, setSpells] = useState<Spell[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [searchType, setSearchType] = useState<'character' | 'spell'>('character')
  const [filteredResults, setFilteredResults] = useState<(Character | Spell)[]>([])

  useEffect(() => {
    fetchAllCharacters().then(setCharacters)
    fetchSpells().then(setSpells)
  }, [])

  useEffect(() => {
    const term = searchTerm.toLowerCase()
    if (searchType === 'character') {
      setFilteredResults(
        characters.filter(c => c.name.toLowerCase().includes(term))
      )
    } else {
      setFilteredResults(
        spells.filter(s =>
          s.name.toLowerCase().includes(term) ||
          s.description.toLowerCase().includes(term)
        )
      )
    }
  }, [searchTerm, searchType, characters, spells])

  return (
    <div className="p-6 text-white">
      <h1 className="text-3xl font-bold mb-4">Search</h1>

      <div className="mb-4 flex gap-4">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 rounded bg-zinc-800 text-white"
        />
        <select
          className="p-2 bg-zinc-700 text-white"
          value={searchType}
          onChange={(e) => setSearchType(e.target.value as 'character' | 'spell')}
        >
          <option value="character">Character</option>
          <option value="spell">Spell</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredResults.map((item) => (
          <div
            key={(item as Character).id || (item as Spell).id}
            className="p-4 bg-zinc-700 rounded shadow"
          >
            {'house' in item ? (
              <>
                <Link
                  to={`/characters/${item.id}`}
                  className="font-bold text-lg hover:underline block"
                >
                  {item.name}
                </Link>
                <p className="text-sm">House: {item.house}</p>
                <p className="text-sm italic">Actor: {item.actor}</p>
              </>
            ) : (
              <>
                <p className="font-bold text-lg">{item.name}</p>
                <p className="text-sm italic">{item.description}</p>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Search