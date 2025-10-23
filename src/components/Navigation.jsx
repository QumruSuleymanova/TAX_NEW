import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import initiativeLogo from '../assets/logo-new-1.png'

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const location = useLocation()
  const currentPath = location.pathname

  const navigationItems = [
    { id: 'home', label: 'Home', path: '/', hasDropdown: false },
    {
      id: 'about',
      label: 'About',
      hasDropdown: true,
      subItems: [
        { id: 'about-initiative', label: 'About the Initiative', path: '/about-initiative' },
        { id: 'partners', label: 'Partners', path: '/partners' }
      ]
    },
    {
      id: 'focus-areas',
      label: 'Focus Areas & Tools',
      hasDropdown: true,
      subItems: [
        { id: 'pillar-1', label: 'Pillar 1: Common Core Activities', path: '/pillar-1' },
        { id: 'pillar-2', label: 'Pillar 2: Technical Approaches', path: '/pillar-2' },
        { id: 'pillar-3', label: 'Pillar 3: Transition Finance', path: '/pillar-3' },
        { id: 'additional-areas', label: 'Additional Alignment Areas', path: '/additional-areas' }
      ]
    },
    {
      id: 'learning',
      label: 'Learning & Resources',
      hasDropdown: true,
      subItems: [
        { id: 'publications', label: 'Roadmap Publications', path: '/publications' },
        { id: 'interoperability-principles', label: 'Principles for Taxonomy Interoperability', path: '/interoperability-principles' },
        { id: 'other-resources', label: 'Other Learning Sources', path: '/other-resources' }
      ]
    },
    {
      id: 'news-events',
      label: 'News & Events',
      hasDropdown: true,
      subItems: [
        { id: 'news', label: 'News', path: '/news' },
        { id: 'events', label: 'Events', path: '/events' }
      ]
    },
    { id: 'contact', label: 'Contact', path: '/contact', hasDropdown: false }
  ]

  const handleNavClick = () => {
    setIsMenuOpen(false)
    setOpenDropdown(null)
  }

  const toggleDropdown = (itemId) => {
    setOpenDropdown(openDropdown === itemId ? null : itemId)
  }

  const isActiveItem = (item) => {
    if (item.hasDropdown) {
      return item.subItems?.some(sub => sub.path === currentPath)
    }
    return item.path === currentPath
  }

  const isActiveSubItem = (subItem) => {
    return subItem.path === currentPath
  }

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 py-10">
      <div className="max-w-[1254px] mx-auto px-5">
        <div className="bg-white rounded-3xl px-5 py-6 flex items-center justify-between gap-9 shadow-md">
          {/* Left Menu Items */}
          <div className="hidden lg:flex items-center gap-9">
            <Link
              to="/"
              className={`text-lg font-semibold text-center transition-colors ${
                currentPath === '/'
                  ? 'text-[#1b3629]'
                  : 'text-[#1b3629] hover:text-[#3dac5c]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about-initiative"
              className={`text-lg font-semibold text-center transition-colors ${
                currentPath === '/about-initiative' || currentPath === '/partners'
                  ? 'text-[#1b3629]'
                  : 'text-[#1b3629] hover:text-[#3dac5c]'
              }`}
            >
              About
            </Link>
            <div className="relative">
              <button
                onClick={() => toggleDropdown('focus-areas')}
                className="text-lg font-semibold text-center text-[#1b3629] hover:text-[#3dac5c] transition-colors flex items-center gap-1"
              >
                Focus Areas and Tools
                <ChevronDown className="w-4 h-4" />
              </button>
              {openDropdown === 'focus-areas' && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  {navigationItems.find(i => i.id === 'focus-areas')?.subItems.map((subItem) => (
                    <Link
                      key={subItem.id}
                      to={subItem.path}
                      onClick={handleNavClick}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:text-[#3dac5c] hover:bg-gray-100 transition-colors"
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Logo (Center) */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <img
                src={initiativeLogo}
                alt="Taxonomy Roadmap Initiative"
                className="h-[117px] w-auto object-contain"
              />
            </Link>
          </div>

          {/* Right Menu Items */}
          <div className="hidden lg:flex items-center gap-9">
            <div className="relative">
              <button
                onClick={() => toggleDropdown('learning')}
                className="text-lg font-semibold text-center text-[#1b3629] hover:text-[#3dac5c] transition-colors flex items-center gap-1"
              >
                Learning and Resources
                <ChevronDown className="w-4 h-4" />
              </button>
              {openDropdown === 'learning' && (
                <div className="absolute top-full right-0 mt-1 w-72 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                  {navigationItems.find(i => i.id === 'learning')?.subItems.map((subItem) => (
                    <Link
                      key={subItem.id}
                      to={subItem.path}
                      onClick={handleNavClick}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:text-[#3dac5c] hover:bg-gray-100 transition-colors"
                    >
                      {subItem.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              to="/news"
              className={`text-lg font-semibold text-center transition-colors ${
                currentPath.startsWith('/news') || currentPath.startsWith('/events')
                  ? 'text-[#1b3629]'
                  : 'text-[#1b3629] hover:text-[#3dac5c]'
              }`}
            >
              News and Events
            </Link>
            <Link
              to="/contact"
              className={`text-lg font-semibold text-center transition-colors ${
                currentPath === '/contact'
                  ? 'text-[#1b3629]'
                  : 'text-[#1b3629] hover:text-[#3dac5c]'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#1b3629]"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white rounded-2xl">
              {navigationItems.map((item) => (
                <div key={item.id}>
                  {item.hasDropdown ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(item.id)}
                        className="w-full text-left px-3 py-2 rounded-md text-base font-semibold text-[#1b3629] hover:text-[#3dac5c] transition-colors flex items-center justify-between"
                      >
                        {item.label}
                        <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === item.id ? 'rotate-180' : ''}`} />
                      </button>

                      {openDropdown === item.id && (
                        <div className="ml-4 mt-1 space-y-1">
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.id}
                              to={subItem.path}
                              onClick={handleNavClick}
                              className="block w-full text-left px-3 py-2 text-sm rounded-md text-gray-700 hover:text-[#3dac5c] hover:bg-gray-100 transition-colors"
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={handleNavClick}
                      className="block w-full text-left px-3 py-2 rounded-md text-base font-semibold text-[#1b3629] hover:text-[#3dac5c] transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation

