import { useState, FormEvent } from 'react'
import { createItinerary } from '../services/api'
import { Itinerary } from '../types'

interface Props {
  onItineraryCreated: (itinerary: Itinerary) => void
  loading: boolean
  setLoading: (loading: boolean) => void
}

export function ItineraryForm({ onItineraryCreated, loading, setLoading }: Props) {
  const [fromCity, setFromCity] = useState('')
  const [toCity, setToCity] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [budget, setBudget] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const itinerary = await createItinerary({
        from_city: fromCity,
        destination: toCity,
        start_date: new Date(startDate).toISOString(),
        end_date: new Date(endDate).toISOString(),
        budget: budget ? parseFloat(budget) : undefined,
      })
      onItineraryCreated(itinerary)
    } catch (error) {
      console.error('Error creating itinerary:', error)
      alert('यात्रा योजना बनाने में समस्या आई। कृपया पुनः प्रयास करें।')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="itinerary-form">
      <div className="form-row">
        <div className="form-group">
          <label>कहाँ से / From</label>
          <input
            type="text"
            value={fromCity}
            onChange={(e) => setFromCity(e.target.value)}
            placeholder="Mumbai, Delhi, Bangalore..."
            required
          />
        </div>

        <div className="form-group">
          <label>कहाँ जाना है / To</label>
          <input
            type="text"
            value={toCity}
            onChange={(e) => setToCity(e.target.value)}
            placeholder="Goa, Manali, Kerala..."
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>यात्रा शुरू / Start Date</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>यात्रा समाप्त / End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label>बजट / Budget (₹)</label>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          placeholder="कुल बजट रुपये में / Total budget in INR"
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? '⏳ योजना बना रहे हैं...' : '🎯 यात्रा योजना बनाएं / Plan My Trip'}
      </button>
    </form>
  )
}
