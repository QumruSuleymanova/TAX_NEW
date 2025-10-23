import { Mail, Clock, Users } from 'lucide-react'

const ContactInfo = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      description: 'Send us an email',
      content: 'qumru.suleymanli@gmail.com',
      link: 'mailto:qumru.suleymanli@gmail.com'
    },
    {
      icon: Clock,
      title: 'Response Time',
      description: 'We typically respond',
      content: '24-48 hours',
      link: null
    },
    {
      icon: Users,
      title: 'Support',
      description: 'Always here to help',
      content: 'Get in touch anytime',
      link: null
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-[1000px] mx-auto">
      {contactMethods.map((method, index) => {
        const Icon = method.icon
        const content = method.link ? (
          <a
            href={method.link}
            className="text-[#3dac5c] hover:underline text-sm font-medium transition-colors"
          >
            {method.content}
          </a>
        ) : (
          <p className="text-gray-600 text-sm">{method.content}</p>
        )

        return (
          <div
            key={index}
            className="text-center p-6 rounded-lg bg-gradient-to-br from-[#3dac5c]/5 to-[#3dac5c]/0 border border-[#3dac5c]/10 hover:border-[#3dac5c]/20 transition-all"
          >
            <div className="w-12 h-12 bg-[#3dac5c]/10 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-[#3dac5c]/20 transition-colors">
              <Icon className="w-6 h-6 text-[#3dac5c]" />
            </div>
            <h3 className="font-semibold text-[#1e1e1e] mb-1 text-sm">{method.title}</h3>
            <p className="text-gray-500 text-xs mb-2">{method.description}</p>
            {content}
          </div>
        )
      })}
    </div>
  )
}

export default ContactInfo
