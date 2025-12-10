import axios from 'axios'
import { Itinerary } from '../types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const createItinerary = async (data: {
  from_city: string
  destination: string
  start_date: string
  end_date: string
  budget?: number
  preferences?: Record<string, any>
}): Promise<Itinerary> => {
  const response = await api.post('/api/v1/itinerary/', data)
  return response.data
}

export const getItinerary = async (id: number): Promise<Itinerary> => {
  const response = await api.get(`/api/v1/itinerary/${id}`)
  return response.data
}
