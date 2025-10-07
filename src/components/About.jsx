import { Target, Eye, Heart, Users, Award, Clock } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: <Award className="text-primary" size={32} />,
      title: 'Qualidade',
      description: 'Utilizamos materiais de primeira linha e técnicas avançadas para garantir a excelência em cada projeto.'
    },
    {
      icon: <Clock className="text-primary" size={32} />,
      title: 'Pontualidade',
      description: 'Cumprimos rigorosamente os prazos estabelecidos, respeitando o cronograma acordado com nossos clientes.'
    },
    {
      icon: <Users className="text-primary" size={32} />,
      title: 'Equipe Especializada',
      description: 'Profissionais qualificados e experientes, constantemente atualizados com as melhores práticas do mercado.'
    }
  ]

  const stats = [
    { number: '10+', label: 'Anos de Experiência' },
    { number: '200+', label: 'Projetos Concluídos' },
    { number: '100%', label: 'Clientes Satisfeitos' },
    { number: '24/7', label: 'Suporte Técnico' }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sobre a JMS Construções
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Uma empresa sólida, comprometida com a excelência e dedicada a transformar 
            projetos em realidade com qualidade e confiança.
          </p>
        </div>

        {/* Company Story */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900">
              Nossa História
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Fundada em Florianópolis, a JMS Construções nasceu da paixão por construir 
                e da visão de oferecer serviços de construção civil com padrão de excelência. 
                Expandimos nossa atuação para todo o território nacional, levando nossa expertise 
                e qualidade técnica para clientes em qualquer região do Brasil.
              </p>
              <p>
                Nossa trajetória é marcada por projetos desafiadores e soluções inovadoras 
                em diferentes estados brasileiros, sempre priorizando a satisfação do cliente 
                e a entrega de obras que superam expectativas. Cada projeto é tratado com o 
                cuidado e atenção que merece, desde o planejamento inicial até a entrega final.
              </p>
              <p>
                Hoje, somos reconhecidos nacionalmente pela nossa capacidade técnica, pontualidade 
                e comprometimento com a qualidade, características que nos diferenciam no 
                competitivo mercado da construção civil brasileira.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-slate-50 rounded-xl">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl">
            <Target className="text-primary mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 mb-4">Missão</h3>
            <p className="text-gray-600">
              Oferecer serviços de construção civil com excelência técnica, 
              qualidade superior e atendimento personalizado, superando as 
              expectativas dos nossos clientes.
            </p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl">
            <Eye className="text-primary mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 mb-4">Visão</h3>
            <p className="text-gray-600">
              Ser reconhecida como a empresa de construção civil de referência 
              no Brasil, conhecida pela inovação, qualidade e 
              comprometimento com nossos clientes em todo território nacional.
            </p>
          </div>

          <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-slate-50 rounded-xl">
            <Heart className="text-primary mx-auto mb-4" size={48} />
            <h3 className="text-xl font-bold text-gray-900 mb-4">Valores</h3>
            <p className="text-gray-600">
              Integridade, transparência, qualidade, inovação e respeito. 
              Estes são os pilares que guiam todas as nossas ações e 
              relacionamentos comerciais.
            </p>
          </div>
        </div>

        {/* Differentials */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">
            Nossos Diferenciais
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 hover:bg-slate-50 rounded-xl transition-colors duration-200">
                <div className="mb-4 flex justify-center">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">
                  {value.title}
                </h4>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
