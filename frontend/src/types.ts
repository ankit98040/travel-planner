export interface Itinerary {
  id: number
  from_city: string
  destination: string
  start_date: string
  end_date: string
  budget?: number
  itinerary_data: {
    from_city: string
    destination: string
    duration_days: number
    daily_plan: DailyPlan[]
    estimated_budget: number
    budget_breakdown?: {
      accommodation: string
      food: string
      transport: string
      activities: string
    }
    recommendations: Recommendations
  }
}

export interface DailyPlan {
  day: number
  date: string
  activities: Activity[]
}

export interface Activity {
  time: string
  activity: string
  duration: string
}

export interface Recommendations {
  accommodation: string
  transportation: string
  dining: string
  best_time?: string
}
