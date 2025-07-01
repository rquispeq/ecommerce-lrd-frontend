import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch('http://localhost:8080/api/ping')
      .then( res => res.json())
      .then( data => setMessage(data.message))
      .catch( err => setMessage("Error: "+ err.message) )
  },[])

  return <div>
    {message || 'Cargando'}
  </div>
}

export default App
