import { useParams, Link, Navigate } from 'react-router-dom'
import { ExternalLink, Calendar, MapPin, Users, Target } from 'lucide-react'
import { eventItems } from '../data/eventsData'

const EventItem = () => {
  const { id } = useParams()

  // Find event item by ID or slug
  const eventItem = eventItems.find(item =>
    item.id.toString() === id || item.slug === id
  )

  if (!eventItem) {
    return <Navigate to="/events" replace />
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'ongoing':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'upcoming':
        return 'Upcoming'
      case 'completed':
        return 'Completed'
      case 'ongoing':
        return 'Ongoing'
      default:
        return 'Unknown'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-32">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            to="/events"
            className="mb-6 text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Events
          </Link>

          <div className="mt-6">
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {eventItem.date}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {eventItem.location}
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(eventItem.status)}`}>
                {getStatusLabel(eventItem.status)}
              </span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              {eventItem.title}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {eventItem.description}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Event Image */}
        {eventItem.image && (
          <div className="mb-12">
            <img
              src={eventItem.image}
              alt={eventItem.title}
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </div>
        )}

        {/* Event Content */}
        <div className="prose prose-lg max-w-none">
          <div className="text-gray-700 leading-relaxed whitespace-pre-line">
            {eventItem.content}
          </div>
        </div>

        {/* Event Agenda */}
        {eventItem.agenda && (
          <div className="mt-12 border-t border-gray-200 pt-8">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Event Agenda</h3>

            {/* Objectives */}
            {eventItem.agenda.objectives && (
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-primary" />
                  Event Objectives
                </h4>
                <ul className="space-y-3">
                  {eventItem.agenda.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-700">
                      <span className="w-6 h-6 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      {objective}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Speakers */}
            {eventItem.agenda.speakers && (
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Speakers & Participants
                </h4>
                <div className="grid md:grid-cols-2 gap-6">
                  {eventItem.agenda.speakers.openingRemarks && (
                    <div className="bg-white p-6 rounded-lg border border-gray-200">
                      <h5 className="font-semibold text-gray-900 mb-3">Opening Remarks</h5>
                      <ul className="space-y-2">
                        {eventItem.agenda.speakers.openingRemarks.map((speaker, index) => (
                          <li key={index} className="text-gray-700 flex items-center gap-2">
                            <span className="w-2 h-2 bg-primary rounded-full"></span>
                            {speaker}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {eventItem.agenda.speakers.panelSpeakers && (
                    <div className="bg-white p-6 rounded-lg border border-gray-200">
                      <h5 className="font-semibold text-gray-900 mb-3">Panel Speakers</h5>
                      <ul className="space-y-2">
                        {eventItem.agenda.speakers.panelSpeakers.map((speaker, index) => (
                          <li key={index} className="text-gray-700 flex items-center gap-2">
                            <span className="w-2 h-2 bg-secondary rounded-full"></span>
                            {speaker}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {eventItem.agenda.speakers.moderator && (
                  <div className="mt-4 bg-accent/20 p-4 rounded-lg">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-gray-900">Moderator:</span>
                      <span className="text-gray-700">{eventItem.agenda.speakers.moderator}</span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* External Links */}
        {eventItem.links && eventItem.links.length > 0 && (
          <div className="mt-12 border-t border-gray-200 pt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Related Links</h3>
            <div className="space-y-3">
              {eventItem.links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white p-4 rounded-lg border border-gray-200 hover:border-primary/30 hover:shadow-md transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-900 group-hover:text-primary">
                      {link.text}
                    </span>
                    <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-primary" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-16 border-t border-gray-200 pt-8">
          <div className="flex justify-between items-center">
            <Link
              to="/events"
              className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              ← Back to All Events
            </Link>

            <div className="text-sm text-gray-500">
              Event Details
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventItem