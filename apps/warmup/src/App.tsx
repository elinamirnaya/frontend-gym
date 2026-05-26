import { useLocalStorage } from '@gym/shared'

function App() {
  const [name, setName] = useLocalStorage('warmup-name', '')

  return (
    <div>
      <h1>Warmup</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Введи своё имя"
      />
      {name && <p>Привет, {name}!</p>}
    </div>
  )
}

export default App
