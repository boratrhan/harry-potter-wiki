import { useState, useEffect } from 'react'
import type { Character } from '../types/Characters'
import { fetchAllCharacters } from '../services/character.service'

const Soulmate = () => {
  const [characters, setCharacters] = useState<Character[]>([])
  const [selectedChar1, setSelectedChar1] = useState<Character | null>(null)
  const [selectedChar2, setSelectedChar2] = useState<Character | null>(null)
  const [matchPercentage, setMatchPercentage] = useState<number | null>(null)

  useEffect(() => {
    fetchAllCharacters().then(setCharacters)
  }, [])

  const handleSelect = (event: React.ChangeEvent<HTMLSelectElement>, side: 1 | 2) => {
    const selectedId = event.target.value
    const selectedChar = characters.find(char => char.id === selectedId)
    if (!selectedChar) return

    if (side === 1) {
      if (selectedChar2 && selectedChar2.gender === selectedChar.gender) {
        alert('Characters must be of opposite gender. All characters are considered heterosexual.')
        return
      }
      setSelectedChar1(selectedChar)
    } else {
      if (selectedChar1 && selectedChar1.gender === selectedChar.gender) {
        alert('Characters must be of opposite gender. All characters are considered heterosexual.')
        return
      }
      setSelectedChar2(selectedChar)
    }
  }

  useEffect(() => {
    if (selectedChar1 && selectedChar2) {
      let score = 0
      const total = 5
      const age1 = selectedChar1.yearOfBirth || 0
      const age2 = selectedChar2.yearOfBirth || 0
      if (Math.abs(age1 - age2) <= 5) score++
      if (selectedChar1.house && selectedChar1.house === selectedChar2.house) score++
      if (selectedChar1.patronus && selectedChar1.patronus === selectedChar2.patronus) score++
      if (selectedChar1.ancestry === selectedChar2.ancestry) score++
      if (selectedChar1.wand.core && selectedChar1.wand.core === selectedChar2.wand.core) score++
      setMatchPercentage(Math.round((score / total) * 100))
    } else {
      setMatchPercentage(null)
    }
  }, [selectedChar1, selectedChar2])

  return (
    <div className="flex flex-col gap-6 p-6">
      <h1 className="text-4xl font-bold text-center mb-8">Soulmate Matcher</h1>
      <div className="flex gap-6">
        <div className="w-1/2">
          <h2 className="text-xl font-bold mb-4">Select First Character</h2>
          <select className="w-full p-2 rounded bg-zinc-800 text-white" onChange={(e) => handleSelect(e, 1)} value={selectedChar1?.id || ''}>
            <option value="">-- Choose a character --</option>
            {characters.map((char) => (
              <option key={char.id} value={char.id}>{char.name}</option>
            ))}
          </select>
        </div>

        <div className="w-1/2">
          <h2 className="text-xl font-bold mb-4">Select Second Character</h2>
          <select className="w-full p-2 rounded bg-zinc-800 text-white" onChange={(e) => handleSelect(e, 2)} value={selectedChar2?.id || ''}>
            <option value="">-- Choose a character --</option>
            {characters.map((char) => (
              <option key={char.id} value={char.id}>{char.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-8 text-center">
        {selectedChar1 && selectedChar2 && matchPercentage !== null && (
          <div className="bg-zinc-700 p-4 rounded-lg inline-block">
            <h3 className="text-2xl font-bold mb-2">Match Result</h3>
            <p className="mb-4 text-yellow-300">Compatibility: {matchPercentage}%</p>
            <div className="flex justify-center items-center gap-10">
              <div className="text-center">
                <img src={selectedChar1.image} alt={selectedChar1.name} className="w-24 h-24 object-cover rounded-full mx-auto mb-2" />
                <p>{selectedChar1.name}</p>
              </div>
              <div className="text-center">
                <img src={selectedChar2.image} alt={selectedChar2.name} className="w-24 h-24 object-cover rounded-full mx-auto mb-2" />
                <p>{selectedChar2.name}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Soulmate