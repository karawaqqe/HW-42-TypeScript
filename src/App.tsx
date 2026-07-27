import './App.css'
import { result } from './house'

function App() {
  return (
    <main className="page">
      <section className="card">
        <h1>House</h1>
        <p>Door: {result.doorIsOpen ? 'open' : 'closed'}</p>
        <p>Tenants: {result.tenantsCount}</p>
      </section>
    </main>
  )
}

export default App
