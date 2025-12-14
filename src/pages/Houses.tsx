import { Link } from 'react-router-dom'

const houseList = ['Gryffindor', 'Slytherin', 'Hufflepuff', 'Ravenclaw']

const Houses = () => {
  return (
    <section className="p-6 text-white">
      <h1 className="text-4xl font-bold text-center mb-10">Hogwarts Houses</h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {houseList.map((house) => (
          <Link
            key={house}
            to={`/houses/${house.toLowerCase()}`}
            className="bg-zinc-800 rounded-xl p-6 text-center shadow-lg hover:bg-zinc-700 transition duration-200"
          >
            <h2 className="text-2xl font-semibold">{house}</h2>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Houses