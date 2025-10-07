import { useState } from 'react'
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Import das imagens
import obraIluminacao from '../assets/obra-iluminacao.png'
import obraEstrutura from '../assets/obra-estrutura.png'
import obraVitrine from '../assets/obra-vitrine.png'
import obraPinturaExterna from '../assets/obra-pintura-externa.png'
import obraEletrica from '../assets/obra-eletrica.png'

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const projects = [
    {
      id: 1,
      title: 'Shopping Center - Iluminação LED',
      category: 'Comercial',
      description: 'Projeto completo de iluminação LED para centro comercial com sistema automatizado e design contemporâneo.',
      image: obraIluminacao,
      details: 'Sistema de iluminação inteligente com controle automatizado, sensores de presença e design moderno que maximiza a experiência do cliente e reduz o consumo energético em 40%.'
    },
    {
      id: 2,
      title: 'Edifício Corporativo - Estrutura',
      category: 'Estrutural',
      description: 'Construção de estrutura robusta para edifício corporativo de 8 andares com técnicas avançadas.',
      image: obraEstrutura,
      details: 'Projeto estrutural complexo executado com concreto armado de alta resistência, seguindo rigorosamente as normas ABNT e com acompanhamento técnico especializado em todas as etapas.'
    },
    {
      id: 3,
      title: 'Loja Premium - Vitrine Comercial',
      category: 'Comercial',
      description: 'Design e execução de vitrine comercial premium com acabamento em vidro temperado e iluminação cênica.',
      image: obraVitrine,
      details: 'Vitrine comercial com design arquitetônico sofisticado, utilizando vidro temperado de alta qualidade, estrutura metálica e sistema de iluminação cênica para destacar produtos.'
    },
    {
      id: 4,
      title: 'Fachada Predial - Pintura Especial',
      category: 'Acabamento',
      description: 'Revitalização de fachada predial com pintura especial anti-intempéries e equipamentos de altura.',
      image: obraPinturaExterna,
      details: 'Pintura externa executada com plataforma elevatória, utilizando tintas especiais anti-UV e anti-mofo, garantindo durabilidade superior a 10 anos e acabamento impecável.'
    },
    {
      id: 5,
      title: 'Complexo Empresarial - Sistema Elétrico',
      category: 'Elétrica',
      description: 'Instalação elétrica completa para complexo empresarial com sistema de backup e automação predial.',
      image: obraEletrica,
      details: 'Sistema elétrico completo com quadros de distribuição inteligentes, cabeamento estruturado, sistema de backup (no-break) e automação predial seguindo normas técnicas rigorosas.'
    }
  ]

  const categories = ['Todos', ...new Set(projects.map(project => project.category))]
  const [selectedCategory, setSelectedCategory] = useState('Todos')

  const filteredProjects = selectedCategory === 'Todos' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  const openLightbox = (project, index) => {
    setSelectedImage(project)
    setCurrentImageIndex(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    const nextIndex = (currentImageIndex + 1) % filteredProjects.length
    setSelectedImage(filteredProjects[nextIndex])
    setCurrentImageIndex(nextIndex)
  }

  const prevImage = () => {
    const prevIndex = currentImageIndex === 0 ? filteredProjects.length - 1 : currentImageIndex - 1
    setSelectedImage(filteredProjects[prevIndex])
    setCurrentImageIndex(prevIndex)
  }

  const handleWhatsApp = () => {
    window.open('https://wa.me/5548910448622?text=Olá! Vi o portfólio da JMS Construções e gostaria de saber mais sobre os serviços.', '_blank')
  }

  return (
    <section id="portfolio" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Projetos em Todo o Brasil
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Conheça alguns dos nossos projetos realizados em diferentes regiões do país. 
            Cada obra representa nosso compromisso com a qualidade, inovação e satisfação 
            do cliente, independente da localização.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium transition-all duration-200 text-sm sm:text-base ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer"
              onClick={() => openLightbox(project, index)}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <ExternalLink className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={32} />
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors duration-200">
                  {project.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-br from-primary to-blue-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">
            Gostou do Nosso Trabalho?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Cada projeto é único e desenvolvido com atenção aos detalhes. 
            Entre em contato e vamos discutir como podemos realizar seu sonho.
          </p>
          <Button 
            onClick={handleWhatsApp}
            variant="secondary"
            className="bg-white text-primary hover:bg-gray-100"
          >
            Solicitar Orçamento
          </Button>
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full">
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
              >
                <X size={32} />
              </button>

              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
              >
                <ChevronLeft size={48} />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 z-10"
              >
                <ChevronRight size={48} />
              </button>

              {/* Image and Details */}
              <div className="bg-white rounded-2xl overflow-hidden">
                <img 
                  src={selectedImage.image} 
                  alt={selectedImage.title}
                  className="w-full h-96 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      {selectedImage.category}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {selectedImage.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedImage.details}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Portfolio
