import { ArrowRight, CheckCircle, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Hero = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/5548910448622?text=Olá! Gostaria de solicitar um orçamento.', '_blank')
  }

  const highlights = [
    'Atendimento em todo o Brasil',
    'Mais de 10 anos de experiência',
    'Equipe técnica especializada',
    'Qualidade e pontualidade garantidas'
  ]

  return (
    <section id="home" className="relative bg-gradient-to-br from-slate-50 to-blue-50 pt-20 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Transformamos
                <span className="text-primary block">
                  Seus Projetos
                </span>
                em Realidade
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                A JMS Construções atende todo o Brasil com projetos de construção civil de alta qualidade. 
                Somos especialistas em transformar sonhos em realidade com excelência técnica, 
                comprometimento e atendimento personalizado em qualquer região do país.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-primary flex-shrink-0" size={20} />
                  <span className="text-gray-700 font-medium">{highlight}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleWhatsApp}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white flex items-center justify-center gap-2 text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6"
              >
                <MessageCircle size={18} className="sm:w-5 sm:h-5" />
                <span className="hidden sm:inline">Solicitar Orçamento Grátis</span>
                <span className="sm:hidden">Orçamento Grátis</span>
                <ArrowRight size={18} className="sm:w-5 sm:h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-white text-lg px-8 py-6"
                onClick={() => document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' })}
              >
                Ver Nossos Projetos
              </Button>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-6 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 text-gray-600">
                <MessageCircle size={18} className="text-primary" />
                <span className="font-medium">(48) 9104-4862</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <span>Atendimento Nacional - Sede em Florianópolis/SC</span>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Seu Projeto Começa Aqui
                  </h3>
                  <p className="text-gray-600">
                    Planejamento completo e execução profissional
                  </p>
                </div>
                
                <div className="space-y-4">
                  {[
                    { step: '01', title: 'Consulta Inicial', desc: 'Análise das suas necessidades' },
                    { step: '02', title: 'Projeto Detalhado', desc: 'Desenvolvimento técnico completo' },
                    { step: '03', title: 'Execução', desc: 'Construção com qualidade garantida' },
                    { step: '04', title: 'Entrega', desc: 'Projeto finalizado no prazo' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
