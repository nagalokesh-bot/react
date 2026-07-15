import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/Navbar'
import FirstProject from './FirstProject'
import SecondProject from './SecondProject'
import TailwindCSS from './TailwindCSSProjecr'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        
    

      </div>
      <div>
        <SecondProject/>
      </div>
      
    </>
  )
}

export default App
