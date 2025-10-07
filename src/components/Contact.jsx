import { useState } from 'react'
import { MapPin, Phone, MessageCircle, Instagram, Mail, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Criar mensagem para WhatsApp
    const message = `Olá! Meu nome é ${formData.name}.

📧 Email: ${formData.email}
📱 Telefone: ${formData.phone}
📋 Assunto: ${formData.subject}

💬 Mensagem:
${formData.message}

Aguardo retorno. Obrigado!`

    const whatsappUrl = `https://wa.me/5548910448622?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    
    // Limpar formulário
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    })
  }

  const handleWhatsApp = () => {
    window.open('https://wa.me/5548910448622?text=Olá! Gostaria de mais informações sobre os serviços da JMS Construções.', '_blank')
  }

  const handleInstagram = () => {
    window.open('https://instagram.com/jmsconstrucoes1', '_blank')
  }

  const contactInfo = [
    {
      icon: <MapPin className="text-primary" size={24} />,
      title: 'Sede Nacional',
      content: 'Rua das Flores, 290\nFlorianópolis, SC\nAtendimento em todo Brasil',
      action: () => window.open('https://maps.google.com/?q=Rua+das+Flores+290+Florianópolis+SC', '_blank')
    },
    {
      icon: <Phone className="text-primary" size={24} />,
      title: 'Telefone',
      content: '(48) 9104-4862',
      action: () => window.open('tel:+5548910448622')
    },
    {
      icon: <MessageCircle className="text-primary" size={24} />,
      title: 'WhatsApp',
      content: 'Fale conosco agora',
      action: handleWhatsApp
    },
    {
      icon: <Instagram className="text-primary" size={24} />,
      title: 'Instagram',
      content: '@jmsconstrucoes1',
      action: handleInstagram
    }
  ]

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Entre em Contato
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Pronto para começar seu projeto em qualquer lugar do Brasil? Entre em contato 
            conosco e vamos transformar suas ideias em realidade, onde quer que você esteja.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Solicite seu Orçamento
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
                    placeholder="Seu nome completo"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
                    placeholder="(48) 99999-9999"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Assunto *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
                >
                  <option value="">Selecione o assunto</option>
                  <option value="Construção Residencial">Construção Residencial</option>
                  <option value="Construção Comercial">Construção Comercial</option>
                  <option value="Reforma e Ampliação">Reforma e Ampliação</option>
                  <option value="Projeto Arquitetônico">Projeto Arquitetônico</option>
                  <option value="Consultoria Técnica">Consultoria Técnica</option>
                  <option value="Outros">Outros</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Mensagem *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200 resize-none"
                  placeholder="Descreva seu projeto ou dúvida..."
                />
              </div>

              <Button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white py-4 text-lg flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Enviar via WhatsApp
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Informações de Contato
              </h3>
              <p className="text-gray-600 mb-8">
                Estamos prontos para atender você em todo o Brasil! Entre em contato através 
                de qualquer um dos canais abaixo e nossa equipe retornará o mais breve possível 
                para discutir seu projeto.
              </p>
            </div>

            <div className="grid gap-6">
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  onClick={info.action}
                  className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 cursor-pointer group"
                >
                  <div className="flex-shrink-0 p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors duration-200">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {info.title}
                    </h4>
                    <p className="text-gray-600 whitespace-pre-line">
                      {info.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Contact */}
            <div className="bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-8 text-white">
              <h4 className="text-xl font-bold mb-4">
                Precisa de Atendimento Imediato?
              </h4>
              <p className="mb-6 opacity-90">
                Fale conosco agora mesmo pelo WhatsApp e receba atendimento personalizado.
              </p>
              <Button 
                onClick={handleWhatsApp}
                variant="secondary"
                className="bg-white text-primary hover:bg-gray-100 flex items-center gap-2"
              >
                <MessageCircle size={18} />
                Chamar no WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
