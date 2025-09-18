"use client"

import { useState } from "react"

const MapPin = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
)

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
)

const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
)

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="cursor-pointer">
              <img src="/starbucks-logo.png" alt="Starbucks" className="w-12 h-12 md:w-16 md:h-16" />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 lg:space-x-12">
            <a
              href="/menu"
              className="text-gray-900 hover:text-starbucks-green font-semibold text-sm lg:text-base tracking-wide transition-colors duration-200"
            >
              MENÚ
            </a>
            <a
              href="#"
              className="text-gray-900 hover:text-starbucks-green font-semibold text-sm lg:text-base tracking-wide transition-colors duration-200"
            >
              CAFÉ
            </a>
            <a
              href="#"
              className="text-gray-900 hover:text-starbucks-green font-semibold text-sm lg:text-base tracking-wide transition-colors duration-200"
            >
              EXPERIENCIA STARBUCKS
            </a>
          </nav>

          {/* Desktop Location Finder */}
          <div className="hidden md:flex items-center space-x-2 text-gray-900 hover:text-starbucks-green cursor-pointer transition-colors duration-200">
            <MapPin />
            <span className="font-medium text-sm md:text-base">Localizar Tienda</span>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 cursor-pointer"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <XIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <nav className="px-4 py-4 space-y-4">
              <a
                href="/menu"
                className="block text-gray-900 hover:text-starbucks-green font-semibold text-base py-2 transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                MENÚ
              </a>
              <a
                href="#"
                className="block text-gray-900 hover:text-starbucks-green font-semibold text-base py-2 transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                CAFÉ
              </a>
              <a
                href="#"
                className="block text-gray-900 hover:text-starbucks-green font-semibold text-base py-2 transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                EXPERIENCIA STARBUCKS
              </a>
              <div className="flex items-center space-x-2 text-gray-900 hover:text-starbucks-green cursor-pointer transition-colors duration-200 py-2">
                <MapPin />
                <span className="font-medium text-base">Localizar Tienda</span>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
