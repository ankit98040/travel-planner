import { Itinerary } from '../types'

interface Props {
  itinerary: Itinerary
}

export function ItineraryDisplay({ itinerary }: Props) {
  const { itinerary_data } = itinerary

  return (
    <div className="itinerary-display">
      <h2>🎉 {itinerary_data.from_city} से {itinerary_data.destination} की यात्रा</h2>
      <h3>Your Trip from {itinerary_data.from_city} to {itinerary_data.destination}</h3>
      
      <div className="trip-summary">
        <p><strong>अवधि / Duration:</strong> {itinerary_data.duration_days} दिन / days</p>
        <p><strong>अनुमानित बजट / Estimated Budget:</strong> ₹{itinerary_data.estimated_budget}</p>
        {itinerary_data.budget_breakdown && (
          <div style={{marginTop: '0.5rem', fontSize: '0.9rem'}}>
            <strong>बजट विवरण / Budget Breakdown:</strong>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.5rem'}}>
              <span>🏨 आवास: {itinerary_data.budget_breakdown.accommodation}</span>
              <span>🍽️ भोजन: {itinerary_data.budget_breakdown.food}</span>
              <span>🚗 यातायात: {itinerary_data.budget_breakdown.transport}</span>
              <span>🎯 गतिविधियाँ: {itinerary_data.budget_breakdown.activities}</span>
            </div>
          </div>
        )}
      </div>

      <div className="daily-plans">
        <h3>दैनिक योजना / Daily Plan</h3>
        {itinerary_data.daily_plan.map((day) => (
          <div key={day.day} className="day-card">
            <h3>दिन {day.day} / Day {day.day} - {day.date}</h3>
            <div className="activities">
              {day.activities.map((activity, idx) => (
                <div key={idx} className="activity">
                  <span className="time">{activity.time}</span>
                  <div className="activity-details">
                    <p>{activity.activity}</p>
                    <span className="duration">{activity.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="recommendations">
        <h3>सुझाव / Recommendations</h3>
        <div className="rec-grid">
          <div className="rec-item">
            <strong>🏨 आवास / Accommodation:</strong>
            <p>{itinerary_data.recommendations.accommodation}</p>
          </div>
          <div className="rec-item">
            <strong>🚗 यातायात / Transportation:</strong>
            <p>{itinerary_data.recommendations.transportation}</p>
          </div>
          <div className="rec-item">
            <strong>🍽️ भोजन / Dining:</strong>
            <p>{itinerary_data.recommendations.dining}</p>
          </div>
          {itinerary_data.recommendations.best_time && (
            <div className="rec-item">
              <strong>🌤️ सर्वोत्तम समय / Best Time:</strong>
              <p>{itinerary_data.recommendations.best_time}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
