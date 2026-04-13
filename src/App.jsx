import { useState } from 'react'

import cavalo from './assets/cavalo.jpg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={cavalo} className="base" width="1000" height="150" alt="" />
        </div>
        <div>
          <h1>Cavalo Nordestino</h1>
          <p>
          O Cavalo Nordestino ou Cavalo Crioulo Nordestino, também conhecido por Cavalo de Mourão (vulgo Mourão), Cavalo Pé Duro Nordestino ou Cavalo Sertanejo do Nordeste é uma raça de cavalos surgida na região nordeste do Brasil.
          </p>
        </div>
      </section>
      <div className="ticks"></div>
    </>
  )
}

export default App
