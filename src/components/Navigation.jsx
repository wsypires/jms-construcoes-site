import { useState } from 'react'
import { Menu, X, Phone, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import logoJms from '../assets/logo-jms-melhorada.png'

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuItems = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre Nós', href: '#about' },
    { name: 'Serviços', href: '#services' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Contato', href: '#contact' }
  ]

  const handleWhatsApp = () => {
    window.open('https://wa.me/5548910448622?text=Olá! Gostaria de solicitar um orçamento.', '_blank')
  }

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img 
              src={logoJms} 
              alt="JMS Construções" 
              className="h-10 w-auto"
            />
            <span className="ml-3 text-xl font-bold text-gray-800">
              JMS Construções
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              onClick={handleWhatsApp}
              className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2"
            >
              <MessageCircle size={16} />
              Orçamento Grátis
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 z-50 bg-white shadow-lg border-t">
            <div className="px-4 pt-4 pb-6 space-y-3">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-primary block px-4 py-3 rounded-lg text-base font-medium transition-colors duration-200 hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <Button 
                onClick={() => {
                  handleWhatsApp()
                  setIsMenuOpen(false)
                }}
                className="w-full mt-4 bg-primary hover:bg-primary/90 text-white flex items-center justify-center gap-2 py-3"
              >
                <MessageCircle size={16} />
                Orçamento Grátis
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navigation
