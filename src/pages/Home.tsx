import { useEffect, useState } from 'react'
import { fetchAllCharacters } from '../services/character.service'
import { fetchSpells } from '../services/spell.service'

const Home: React.FC = () => {
  const [characterCount, setCharacterCount] = useState(0)
  const [spellCount, setSpellCount] = useState(0)

  useEffect(() => {
    fetchAllCharacters().then(data => setCharacterCount(data.length))
    fetchSpells().then(data => setSpellCount(data.length))
  }, [])

  return (
    <section className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to PotterVerse Wiki 🧙‍♂️</h1>
      <p className="text-lg max-w-xl mx-auto mb-6">
        Explore the world of Harry Potter – characters, houses, magical duels, and more!
      </p>
      <p className="text-md mb-4">Characters Available: {characterCount}</p>
      <p className="text-md mb-8">Spells Available: {spellCount}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-items-center">
        <div>
          <img src="https://img.icons8.com/color/96/gryffindor.png" alt="Gryffindor" className="h-32" />
          <p>Gryffindor</p>
        </div>
        <div>
          <img src="https://img.icons8.com/color/96/slytherin.png" alt="Slytherin" className="h-32" />
          <p>Slytherin</p>
        </div>
        <div>
          <img src="https://img.icons8.com/color/96/hufflepuff.png" alt="Hufflepuff" className="h-32" />
          <p>Hufflepuff</p>
        </div>
        <div>
          <img src="https://img.icons8.com/color/96/ravenclaw.png" alt="Ravenclaw" className="h-32" />
          <p>Ravenclaw</p>
        </div>
      </div>
    </section>
  )
}

export default Home