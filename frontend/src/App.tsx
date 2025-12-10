import { useState } from 'react'
import { ItineraryForm } from './components/ItineraryForm'
import { ItineraryDisplay } from './components/ItineraryDisplay'
import { Itinerary } from './types'
import './App.css'

function App() {
  const [itinerary, setItinerary] = useState<Itinerary | null>(null)
  const [loading, setLoading] = useState(false)

  return (
    <div className="app">
      <header>
        <h1>🇮🇳 भारत यात्रा योजनाकार</h1>
        <h2>India Travel Planner</h2>
        <p>AI से अपनी सपनों की यात्रा की योजना बनाएं | Plan your dream trip with AI</p>
      </header>
      
      <main>
        <ItineraryForm 
          onItineraryCreated={setItinerary}
          loading={loading}
          setLoading={setLoading}
        />
        
        {loading && <div className="loading">आपकी यात्रा योजना तैयार हो रही है... ✈️</div>}
        
        {itinerary && !loading && (
          <ItineraryDisplay itinerary={itinerary} />
        )}
      </main>
    </div>
  )
}

export default App
