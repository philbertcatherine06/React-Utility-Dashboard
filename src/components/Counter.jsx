import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  const increment = () => {
    setCount((value) => value + 1)
  }

  const decrement = () => {
    setCount((value) => (value > 0 ? value - 1 : 0))
  }

  const reset = () => {
    setCount(0)
  }

  return (
    <section className="card card--counter">
      <h2>Counter</h2>
      <p className="value">{count}</p>
      {count === 0 && <p className="message">Minimum limit reached</p>}
      <>
        <button type="button" onClick={increment}>
          Increment
        </button>
        <button type="button" onClick={decrement} disabled={count === 0}>
          Decrement
        </button>
        <button type="button" className="btn-reset" onClick={reset}>
          Reset
        </button>
      </>
    </section>
  )
}

export default Counter
