import { useState } from 'react'

function RandomNumberGenerator() {
  const [number, setNumber] = useState(null)

  const generateRandomNumber = () => {
    const randomInteger = Math.floor(Math.random() * 100) + 1
    setNumber(randomInteger)
  }

  return (
    <section className="card card--rng">
      <h2>Random Number Generator</h2>
      <>
        {number === null ? (
          <p className="message">No number generated yet</p>
        ) : (
          <p className="value">{number}</p>
        )}
      </>
      <>
        <button type="button" onClick={generateRandomNumber}>
          Generate Random Number
        </button>
      </>
    </section>
  )
}

export default RandomNumberGenerator
