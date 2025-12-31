'use client'

import { useState, useEffect } from 'react'
import {
  Library, User, Bell, Menu, X, Search,
  HelpCircle, Phone, LogOut, Settings
} from 'lucide-react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const pathname = usePathname()
  const router = useRouter()

  // Navigation links
  const navLinks = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'Layout', href: '/layout-view', icon: '🗺️' },
    { name: 'Book Now', href: '/book', icon: '🎯' },
    { name: 'Pricing', href: '/pricing', icon: '💰' },
    { name: 'About', href: '/about', icon: '🏢' },
    { name: 'Contact', href: '/contact', icon: '📞' },
    { name: 'FAQ', href: '/faq', icon: '❓' },
  ]

  const userLinks = [
    { name: 'My Profile', href: '/profile', icon: <User className="w-4 h-4" /> },
    { name: 'My Bookings', href: '/profile', icon: '📚' },
    { name: 'Favorites', href: '/profile#favorites', icon: '❤️' },
    { name: 'Settings', href: '/settings', icon: <Settings className="w-4 h-4" /> },
    { name: 'Help Center', href: '/help', icon: <HelpCircle className="w-4 h-4" /> },
  ]

  useEffect(() => {
    // Check login status (in real app, check from auth context)
    const token = localStorage.getItem('token')
    setIsLoggedIn(!token)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLoggedIn(false)
    setUserMenuOpen(false)
    router.push('/login')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const handleLinkClick = () => {
    setMobileMenuOpen(false)
    setUserMenuOpen(false)
    setSearchOpen(false)
  }

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuOpen && !event.target.closest('.user-menu')) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [userMenuOpen])

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-3 sm:px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link href="/" className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                <Library className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-gray-900">StudyNest</h1>
                <p className="text-xs text-gray-600">Library Seat Booking</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.slice(0, 4).map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${pathname === link.href ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'}`}
              >
                {link.name}
              </Link>
            ))}

            {/* More dropdown */}
            <div className="relative group">
              <button className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 flex items-center gap-1">
                More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-lg border invisible group-hover:visible">
                {navLinks.slice(4).map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl"
                    onClick={handleLinkClick}
                  >
                    {link.icon} {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search Button */}
            <button
              className="p-2 text-gray-600 hover:text-blue-600 md:hidden"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Desktop Search */}
            <div className="hidden md:block relative">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search seats, libraries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              </form>
            </div>

            {/* Notifications */}
            <button className="p-2 text-gray-600 hover:text-blue-600 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* User Actions */}
            {isLoggedIn ? (
              <div className="relative user-menu">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl hover:from-blue-100 hover:to-purple-100"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                    U
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-sm font-medium">User Name</div>
                    <div className="text-xs text-gray-500">Premium Member</div>
                  </div>
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {userMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border z-50">
                    <div className="p-4 border-b">
                      <div className="font-medium">User Name</div>
                      <div className="text-sm text-gray-500">user@example.com</div>
                    </div>
                    <div className="p-2">
                      {userLinks.map((link) => (
                        <Link
                          key={link.name}
                          href={link.href}
                          className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg"
                          onClick={handleLinkClick}
                        >
                          {link.icon}
                          {link.name}
                        </Link>
                      ))}
                    </div>
                    <div className="p-2 border-t">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 text-sm font-medium">
                    <User className="w-4 h-4" />
                    Login
                  </button>
                </Link>
                <Link href="/register">
                  <button className="hidden sm:block px-4 py-2 border border-blue-600 text-blue-600 rounded-xl hover:bg-blue-50 text-sm font-medium">
                    Sign Up
                  </button>
                </Link>
                <Link href="/login" className="sm:hidden">
                  <button className="p-2 bg-blue-600 text-white rounded-lg">
                    <User className="w-4 h-4" />
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Search Bar */}
        {searchOpen && (
          <div className="md:hidden py-3 border-t">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search seats, libraries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </form>
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t pt-4 pb-6 animate-fadeIn">
            {/* Main Links */}
            <div className="space-y-1 mb-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg ${pathname === link.href ? 'bg-blue-50 text-blue-600' : 'hover:bg-gray-100'}`}
                >
                  <span className="text-lg">{link.icon}</span>
                  <span className="font-medium">{link.name}</span>
                </Link>
              ))}
            </div>

            {/* User Links */}
            {isLoggedIn ? (
              <div className="space-y-1 mb-6">
                {userLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100"
                  >
                    {link.icon}
                    <span className="font-medium">{link.name}</span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 mb-6">
                <Link href="/login">
                  <button className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium">
                    Login
                  </button>
                </Link>
                <Link href="/register">
                  <button className="w-full py-3 border border-blue-600 text-blue-600 rounded-xl font-medium">
                    Sign Up
                  </button>
                </Link>
              </div>
            )}

            {/* Contact Info */}
            <div className="p-4 bg-blue-50 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Phone className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium">Need Help?</p>
                  <p className="text-sm text-blue-700">Call: +91 98765 43210</p>
                </div>
              </div>
              <Link href="/contact">
                <button className="w-full py-2 text-sm bg-white text-blue-600 rounded-lg border border-blue-200">
                  Contact Support
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}