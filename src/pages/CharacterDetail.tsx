import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getCharacterById } from '../services/characterDetail.service'
import type { Character } from '../types/Characters'

const CharacterDetail = () => {
  const { id } = useParams()
  const [character, setCharacter] = useState<Character | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getCharacterById(id as string)
        setCharacter(data)
      } catch (error) {
        console.error('Failed to fetch character:', error)
      }
    }

    fetchData()
  }, [id])

  if (!character) return <p className="text-white text-center mt-10">Loading...</p>

  const fields: (keyof Character)[] = [
    'name', 'alternate_names', 'species', 'gender', 'house', 'dateOfBirth',
    'yearOfBirth', 'wizard', 'ancestry', 'eyeColour', 'hairColour',
    'wand', 'patronus', 'hogwartsStudent', 'hogwartsStaff', 'actor',
    'alternate_actors', 'alive'
  ]

  const formatValue = (key: keyof Character): string => {
    const value = character[key]

    if (Array.isArray(value)) {
      return value.length ? value.join(', ') : 'None'
    }

    if (typeof value === 'object' && value !== null) {
      return Object.entries(value)
        .map(([k, v]) => `${k}: ${v}`)
        .join(', ')
    }

    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No'
    }

    if (value === '') {
      return 'N/A'
    }

    return String(value)
  }

  return (
    <div className="max-w-4xl mx-auto mt-10 text-white">
      <img src={character.image} alt={character.name} className="w-40 h-40 object-cover mx-auto rounded-full mb-4 border-4 border-purple-500" />
      <h1 className="text-4xl font-bold text-center mb-6">{character.name}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-zinc-800 p-6 rounded-lg shadow-lg">
        {fields.map((field) => (
          <div key={field} className="bg-zinc-700 p-4 rounded">
            <strong className="capitalize">{field.replace(/_/g, ' ')}:</strong> {formatValue(field)}
          </div>
        ))}
      </div>
    </div>
  )
}

export default CharacterDetail