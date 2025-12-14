import { useEffect, useState } from 'react'
import { fetchAllCharacters } from '../services/character.service'
import { fetchSpells } from '../services/spell.service'
import type { Character } from '../types/Characters'
import type { Spell } from '../types/Spell'

const Duel = () => {
  const [characters, setCharacters] = useState<Character[]>([])
  const [spells, setSpells] = useState<Spell[]>([])
  const [char1, setChar1] = useState<Character | null>(null)
  const [char2, setChar2] = useState<Character | null>(null)
  const [spell1, setSpell1] = useState<Spell | null>(null)
  const [spell2, setSpell2] = useState<Spell | null>(null)
  const [selectedCharId, setSelectedCharId] = useState<string>('')
  const [betAmount, setBetAmount] = useState<number>(10)
  const [points, setPoints] = useState<number>(100)
  const [result, setResult] = useState<string>('')
  const [odds, setOdds] = useState<[number, number] | null>(null)

  useEffect(() => {
    fetchAllCharacters().then(setCharacters)
    fetchSpells().then(setSpells)
  }, [])

  const generateRandomOdds = (): [number, number] => {
    let odd1 = parseFloat((Math.random() * 3 + 1).toFixed(2))
    let odd2 = parseFloat((Math.random() * 3 + 1).toFixed(2))

    while (Math.abs(odd1 - odd2) < 0.05) {
      odd2 = parseFloat((Math.random() * 3 + 1).toFixed(2))
    }

    return [odd1, odd2]
  }

  useEffect(() => {
    if (char1 && char2 && spell1 && spell2) {
      setOdds(generateRandomOdds())
    } else {
      setOdds(null)
    }
  }, [char1, char2, spell1, spell2])

  const getSpellScore = (spell: Spell) => {
    let score = 0
    if (spell.name.length > 0) score += 1
    if (spell.description.length > 50) score += 1
    if (/[aex]/i.test(spell.name)) score += 1
    if (/curse/i.test(spell.description)) score += 3
    if (/damage/i.test(spell.description)) score += 2
    if (/explosion/i.test(spell.description)) score += 1
    return score
  }

  const handleDuel = () => {
    if (!char1 || !char2 || !selectedCharId || betAmount <= 0 || !spell1 || !spell2 || !odds) return

    const score1 = getSpellScore(spell1)
    const score2 = getSpellScore(spell2)

    const [odds1, odds2] = odds

    const isChar1Winner = score1 > score2
    const winner = isChar1Winner ? char1 : char2
    const selectedWon = selectedCharId === winner.id

    let updatedPoints = points
    if (selectedWon) {
      const payout = selectedCharId === char1.id ? betAmount * odds1 : betAmount * odds2
      updatedPoints += payout
      setResult(`You won! ${winner.name} won the duel. You earned ${payout.toFixed(2)} points.`)
    } else {
      updatedPoints -= betAmount
      setResult(`You lost! ${winner.name} won the duel. You lost ${betAmount} points.`)
    }

    setPoints(updatedPoints)
  }

  return (
    <div className="p-6 text-white">
      <h1 className="text-3xl font-bold mb-4">Spell Duel</h1>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <label>Character 1:</label>
          <select className="w-full p-2 bg-zinc-700" onChange={(e) => setChar1(characters.find(c => c.id === e.target.value) || null)}>
            <option value="">Select</option>
            {characters.map(char => (
              <option key={char.id} value={char.id}>{char.name}</option>
            ))}
          </select>

          <label className="mt-2 block">Spell 1:</label>
          <select className="w-full p-2 bg-zinc-700" onChange={(e) => setSpell1(spells.find(s => s.id === e.target.value) || null)}>
            <option value="">Select</option>
            {spells.map(spell => (
              <option key={spell.id} value={spell.id}>{spell.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Character 2:</label>
          <select className="w-full p-2 bg-zinc-700" onChange={(e) => setChar2(characters.find(c => c.id === e.target.value) || null)}>
            <option value="">Select</option>
            {characters.map(char => (
              <option key={char.id} value={char.id}>{char.name}</option>
            ))}
          </select>

          <label className="mt-2 block">Spell 2:</label>
          <select className="w-full p-2 bg-zinc-700" onChange={(e) => setSpell2(spells.find(s => s.id === e.target.value) || null)}>
            <option value="">Select</option>
            {spells.map(spell => (
              <option key={spell.id} value={spell.id}>{spell.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4">
        <label>Choose your champion:</label>
        <select className="w-full p-2 bg-zinc-700" onChange={(e) => setSelectedCharId(e.target.value)} value={selectedCharId}>
          <option value="">Select</option>
          {[char1, char2].filter(Boolean).map(char => (
            <option key={char!.id} value={char!.id}>{char!.name}</option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label>Bet amount:</label>
        <input
          type="number"
          className="w-full p-2 bg-zinc-700"
          value={betAmount}
          onChange={(e) => setBetAmount(parseFloat(e.target.value))}
        />
      </div>

      {odds && (
        <div className="mb-4 text-yellow-300">
          <p className="font-bold">Odds</p>
          <p>{char1?.name}: {odds[0]}x</p>
          <p>{char2?.name}: {odds[1]}x</p>
        </div>
      )}

      <button
        className="px-6 py-2 bg-green-600 rounded hover:bg-green-700"
        onClick={handleDuel}
      >
        Start Duel
      </button>

      <div className="mt-6 text-lg">{result}</div>
      <div className="mt-2 text-yellow-400">Current Points: {points.toFixed(2)}</div>
    </div>
  )
}

export default Duel