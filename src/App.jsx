import Counter from './components/Counter'
import RandomNumberGenerator from './components/RandomNumberGenerator'
import './App.css'

function App() {
  return (
    <main className="dashboard">
      <header className="dashboard__header">
        <h1>React Utility Dashboard</h1>
        <p>Two independent tools in one app, each with its own state.</p>
      </header>
      <>
        <Counter />
        <RandomNumberGenerator />
      </>
    </main>
  )
}

export default App
