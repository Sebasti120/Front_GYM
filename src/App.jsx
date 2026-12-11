import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Equipos from './pages/Equipos';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Equipos/>
    </>
  )
}

export default App
