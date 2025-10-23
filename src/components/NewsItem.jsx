import { useParams, Link, Navigate } from 'react-router-dom'
import { ExternalLink, Calendar, MapPin } from 'lucide-react'
import { newsItems } from '../data/newsData'

const NewsItem = () => {
  const { id } = useParams()

  // Find news item by ID or slug
  const newsItem = newsItems.find(item =>
    item.id.toString() === id || item.slug === id
  )

  if (!newsItem) {
    return <Navigate to="/news" replace />
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-32">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link
            to="/news"
            className="mb-6 text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to News
          </Link>

          <div className="mt-6">
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {newsItem.date}
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {newsItem.location}
              </div>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              {newsItem.title}
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              {newsItem.description}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* News Image */}
        {newsItem.image && (
          <div className="mb-12">
            <img
              src={newsItem.image}
              alt={newsItem.title}
              className="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </div>
        )}

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <div className="text-gray-700 leading-relaxed whitespace-pre-line">
            {newsItem.content}
          </div>
        </div>

        {/* External Links */}
        {newsItem.links && newsItem.links.length > 0 && (
          <div className="mt-12 border-t border-gray-200 pt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Related Links</h3>
            <div className="space-y-3">
              {newsItem.links.map((link, index) => (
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
              to="/news"
              className="bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              ← Back to All News
            </Link>

            <div className="text-sm text-gray-500">
              News Article
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewsItem