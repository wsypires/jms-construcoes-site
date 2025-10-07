import { MapPin, Phone, MessageCircle, Instagram, Mail } from 'lucide-react'
import logoJms from '../assets/logo-jms-melhorada.png'

const Footer = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/5548910448622?text=Olá! Gostaria de mais informações.', '_blank')
  }

  const handleInstagram = () => {
    window.open('https://instagram.com/jmsconstrucoes1', '_blank')
  }

  const quickLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre Nós', href: '#about' },
    { name: 'Serviços', href: '#services' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Contato', href: '#contact' }
  ]

  const services = [
    'Construção Residencial',
    'Construção Comercial',
    'Reformas e Ampliações',
    'Projetos Arquitetônicos',
    'Consultoria Técnica'
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <img 
                src={logoJms} 
                alt="JMS Construções" 
                className="h-10 w-auto filter brightness-0 invert"
              />
              <span className="ml-3 text-xl font-bold">
                JMS Construções
              </span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Construindo sonhos em todo o Brasil com qualidade, experiência e comprometimento. 
              Sua obra em mãos especializadas, onde quer que você esteja.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={handleWhatsApp}
                className="bg-green-600 hover:bg-green-700 p-2 rounded-full transition-colors duration-200"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </button>
              <button
                onClick={handleInstagram}
                className="bg-pink-600 hover:bg-pink-700 p-2 rounded-full transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Nossos Serviços</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index} className="text-gray-300">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="text-primary flex-shrink-0 mt-1" size={18} />
                  <div>
                    <p className="text-gray-300">
                      Rua das Flores, 290<br />
                      Florianópolis, SC<br />
                      <span className="text-primary font-medium">Atendimento Nacional</span>
                    </p>
                  </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="text-primary flex-shrink-0" size={18} />
                <a 
                  href="tel:+5548910448622"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  (48) 9104-4862
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle className="text-primary flex-shrink-0" size={18} />
                <button
                  onClick={handleWhatsApp}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  WhatsApp
                </button>
              </div>

              <div className="flex items-center gap-3">
                <Instagram className="text-primary flex-shrink-0" size={18} />
                <button
                  onClick={handleInstagram}
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  @jmsconstrucoes1
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} JMS Construções. Todos os direitos reservados.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Desenvolvido com ❤️ para construir o futuro
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
