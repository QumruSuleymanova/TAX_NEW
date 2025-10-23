import { useState } from 'react'
import { Send } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    email: '',
    organization: '',
    category: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Email məlumatlarını hazırla
      const emailBody = `
Name: ${formData.name}
Surname: ${formData.surname}
Email: ${formData.email}
Organization: ${formData.organization}
Feedback Category: ${formData.category}

Message:
${formData.message}
      `.trim()

      // Mailto link ilə email göndər
      const mailtoLink = `mailto:qumru.suleymanli@gmail.com?subject=Contact Form: ${formData.category || 'General Inquiry'}&body=${encodeURIComponent(emailBody)}`

      window.location.href = mailtoLink

      setSubmitStatus('success')

      // Formu təmizlə
      setFormData({
        name: '',
        surname: '',
        email: '',
        organization: '',
        category: '',
        message: ''
      })
    } catch (error) {
      console.error('Error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full bg-[#fafafa] min-h-screen relative overflow-hidden">
      {/* Decorative Circle - Right Side */}
      <div
        className="fixed right-0 w-[845px] h-[873px] rounded-full -z-10 pointer-events-none"
        style={{
          top: '300px',
          right: '-200px',
          transform: 'rotate(120deg)',
          transformOrigin: 'top left',
          background: 'linear-gradient(76deg, rgba(61, 172, 92, 0.05) 0%, rgba(79, 181, 136, 0.05) 100%)',
          backdropFilter: 'blur(2px)'
        }}
      />

      {/* Page Title Section */}
      <section className="relative bg-[#2a5942] py-20">
        <div className="max-w-[1170px] mx-auto px-4">
          <h1 className="text-[32px] font-semibold text-white leading-[120%]">
            Contact us
          </h1>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20">
        <div className="max-w-[1170px] mx-auto px-4">
          {/* Contact Form */}
          <div className="bg-white border border-[#d9d9d9] rounded-lg p-6 max-w-[822px] mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-[#1e1e1e] leading-[140%]">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter name here"
                required
                className="w-full px-4 py-3 border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3dac5c] placeholder:text-[#b3b3b3]"
              />
            </div>

            {/* Surname */}
            <div className="flex flex-col gap-2">
              <label htmlFor="surname" className="text-[#1e1e1e] leading-[140%]">
                Surname
              </label>
              <input
                type="text"
                id="surname"
                name="surname"
                value={formData.surname}
                onChange={handleChange}
                placeholder="Enter surname here"
                required
                className="w-full px-4 py-3 border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3dac5c] placeholder:text-[#b3b3b3]"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[#1e1e1e] leading-[140%]">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email here"
                required
                className="w-full px-4 py-3 border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3dac5c] placeholder:text-[#b3b3b3]"
              />
            </div>

            {/* Organization */}
            <div className="flex flex-col gap-2">
              <label htmlFor="organization" className="text-[#1e1e1e] leading-[140%]">
                Organization
              </label>
              <input
                type="text"
                id="organization"
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                placeholder="Enter organization here"
                className="w-full px-4 py-3 border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3dac5c] placeholder:text-[#b3b3b3]"
              />
            </div>

            {/* Feedback Category */}
            <div className="flex flex-col gap-2">
              <label htmlFor="category" className="text-[#1e1e1e] leading-[140%]">
                Feedback Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3dac5c] text-[#1e1e1e] appearance-none bg-white"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 1rem center',
                  backgroundSize: '1rem'
                }}
              >
                <option value="">Select feedback category</option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Partnership">Partnership Opportunity</option>
                <option value="Technical Question">Technical Question</option>
                <option value="Feedback">Feedback</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-[#1e1e1e] leading-[140%]">
                Share your feedback
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Enter message here"
                required
                rows={5}
                className="w-full px-4 py-3 border border-[#d9d9d9] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3dac5c] placeholder:text-[#b3b3b3] resize-vertical min-h-[80px]"
              />
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700">
                Your email client will open shortly. Please send the email to complete the contact request.
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                Something went wrong. Please try again or email us directly at qumru.suleymanli@gmail.com
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#3dac5c] text-[#f5f5f5] px-4 py-3 rounded-lg hover:bg-[#3dac5c]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Submit
                </>
              )}
            </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
