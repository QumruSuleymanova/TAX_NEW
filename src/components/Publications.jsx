import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Publications = () => {
  const navigate = useNavigate()
  const [expandedSection, setExpandedSection] = useState(null)

  const publications = [
    {
      id: 1,
      title: "Roadmap for Advancing Interoperability and Comparability of Sustainable Finance Taxonomies",
      category: "primary",
      type: "(Core document)",
      status: "available",
      date: "2024",
      description: "The comprehensive roadmap document outlining the initiative's approach, key technical elements, and implementation strategy for advancing global taxonomy interoperability.",
      sections: [
        { id: "rationale", title: "I. Rationale for the Roadmap", description: "Addressing the need for interoperability among frameworks that guide sustainable finance" },
        { id: "technical", title: "II. Key Technical Elements", description: "Three focus pillars for enhancing taxonomy interoperability" },
        { id: "implementation", title: "III. Implementation Strategy", description: "Actionable steps for coordinated global implementation" },
        { id: "additional", title: "IV. Additional Areas", description: "Complementary areas for greater alignment" }
      ],
      features: [
        "Comprehensive framework analysis",
        "Implementation guidelines",
        "Best practice recommendations",
        "Global case studies"
      ],
      downloadLink: "#",
      previewAvailable: true
    },
    {
      id: 2,
      title: "Annual Progress Report 2025",
      category: "reports",
      type: "(Progress report)",
      status: "coming-soon",
      date: "2025",
      description: "Annual assessment of progress made in implementing the Taxonomy Roadmap across global markets and institutions.",
      features: [
        "Implementation progress tracking",
        "Regional analysis",
        "Partnership developments",
        "Future roadmap updates"
      ],
      downloadLink: "#",
      previewAvailable: false
    },
    {
      id: 3,
      title: "Interoperability Principles",
      category: "tools",
      type: "Joint Work",
      status: "coming-soon",
      date: "2025",
      description: "Comprehensive principles for achieving interoperability among sustainable finance taxonomies globally.",
      features: [
        "Interoperability framework",
        "Best practice guidelines",
        "Implementation principles",
        "Alignment approaches"
      ],
      downloadLink: "#",
      previewAvailable: false
    },
    {
      id: 4,
      title: "Global Taxonomy Mapper Tool Documentation",
      category: "tools",
      type: "Joint Work",
      status: "coming-soon",
      date: "2025",
      description: "User guide and technical documentation for the Global Taxonomy Mapper, a flagship tool for comparing taxonomies worldwide.",
      features: [
        "User interface guide",
        "API documentation",
        "Comparison methodologies",
        "Data sources and updates"
      ],
      downloadLink: "#",
      previewAvailable: false
    }
  ]



  const getStatusStyle = (status) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800'
      case 'coming-soon':
        return 'bg-blue-100 text-blue-800'
      case 'in-development':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'available':
        return 'Available'
      case 'coming-soon':
        return 'Coming Soon'
      case 'in-development':
        return 'Coming Soon'
      default:
        return 'Unknown'
    }
  }

  const handleDownload = (publication) => {
    if (publication.status === 'available') {
      // In a real implementation, this would trigger actual download
      alert(`Downloading: ${publication.title}`)
    } else {
      alert(`This publication is ${getStatusLabel(publication.status).toLowerCase()}. Please check back later.`)
    }
  }

  const handlePreview = (publication) => {
    if (publication.previewAvailable) {
      alert(`Preview functionality for "${publication.title}" would open here.`)
    } else {
      alert('Preview not available for this publication.')
    }
  }

  return (
    <div className="w-full bg-[#fafafa]">
      {/* Hero Section */}
      <section className="relative h-[400px] w-full overflow-hidden bg-[#2a5942] pt-64">
        {/* Decorative Circles */}
        <div className="absolute top-[150px] right-[-200px] w-[777px] h-[803px] rounded-full opacity-10 bg-gradient-to-br from-white/5 to-transparent blur-sm" />
        <div className="absolute top-[40px] right-[-100px] w-[724px] h-[747px] rounded-full opacity-10 bg-gradient-to-br from-white/5 to-transparent blur-sm" />

        <div className="relative z-10 max-w-[1170px] mx-auto px-4 pb-20">
          <h1 className="text-[32px] font-semibold text-white leading-[120%] mb-4">
            Publications & Resources
          </h1>
          <p className="text-[16px] text-[#f3f3f3] leading-[153%] max-w-[700px]">
            Access comprehensive documentation, reports, and guidelines for sustainable finance taxonomy implementation
          </p>
        </div>
      </section>


      {/* Publications Grid */}
      <section className="py-20">
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {publications.map((publication) => (
              <div
                key={publication.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                {/* Publication Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="mb-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-medium text-[#757575]">{publication.type}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(publication.status)}`}>
                        {getStatusLabel(publication.status)}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-[#1e1e1e] mb-3 line-clamp-2">
                      {publication.title}
                    </h2>
                    <p className="text-[#333] leading-[153%]">
                      {publication.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-[#1e1e1e] mb-3">Key Features</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {publication.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm text-[#333]">
                          <svg className="w-4 h-4 text-[#3dac5c] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sections (for main roadmap document) */}
                  {publication.sections && (
                    <div className="mb-6">
                      <button
                        onClick={() => setExpandedSection(expandedSection === publication.id ? null : publication.id)}
                        className="flex items-center justify-between w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <span className="font-semibold text-gray-900">Document Structure</span>
                        <svg
                          className={`w-5 h-5 text-gray-500 transition-transform ${expandedSection === publication.id ? 'rotate-180' : ''}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {expandedSection === publication.id && (
                        <div className="mt-3 space-y-3">
                          {publication.sections.map((section) => (
                            <div key={section.id} className="border-l-4 border-primary pl-4">
                              <h4 className="font-semibold text-gray-900">{section.title}</h4>
                              <p className="text-sm text-gray-600">{section.description}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleDownload(publication)}
                      disabled={publication.status !== 'available'}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                        publication.status === 'available'
                          ? 'bg-[#3dac5c] text-white hover:bg-[#3dac5c]/90 shadow-md hover:shadow-lg'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      {publication.status === 'available' ? 'Download PDF' : 'Not Available'}
                    </button>

                    <button
                      onClick={() => handlePreview(publication)}
                      disabled={!publication.previewAvailable}
                      className={`px-4 py-3 rounded-lg font-medium transition-all ${
                        publication.previewAvailable
                          ? 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                          : 'border border-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {publications.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No publications found</h3>
              <p className="text-gray-600">Try selecting a different category or check back later for new publications.</p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-white">
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="bg-white border border-[#d9d9d9] rounded-lg p-8 text-center">
            <h2 className="text-[32px] font-semibold text-[#1b3629] leading-[120%] mb-6">
              Stay Updated on New Publications
            </h2>
            <p className="text-[16px] text-[#333] leading-[153%] mb-8 max-w-3xl mx-auto">
              The initiative partners are continuously developing new resources and tools.
              Check back regularly for the latest publications and updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/news')}
                className="bg-[#3dac5c] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#3dac5c]/90 transition-colors"
              >
                View Latest News
              </button>
              <button
                onClick={() => navigate('/other-resources')}
                className="border border-[#d9d9d9] text-[#1e1e1e] px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Explore Other Resources
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Publications