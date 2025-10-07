import { useState } from 'react'
import { ChevronDown, ChevronRight, CheckCircle, Calendar, DollarSign, User, Plus, Minus } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Services = () => {
  const [expandedSections, setExpandedSections] = useState({})
  const [checkedItems, setCheckedItems] = useState({})
  const [checklistData, setChecklistData] = useState({})

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }))
    
    // Scroll automático para a seção expandida
    setTimeout(() => {
      const element = document.getElementById(`section-${sectionId}`)
      if (element) {
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start',
          inline: 'nearest'
        })
      }
    }, 100)
  }

  const toggleCheckItem = (itemId) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }))
  }

  const updateChecklistData = (itemId, field, value) => {
    setChecklistData(prev => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        [field]: value
      }
    }))
  }

  const servicesData = [
    {
      id: 'planejamento',
      title: 'Planejamento e Projeto',
      description: 'Fase inicial fundamental para o sucesso da obra',
      items: [
        { id: 'topografia', name: 'Levantamento topográfico' },
        { id: 'sondagem', name: 'Estudo do solo (sondagem / geotecnia)' },
        { id: 'arquitetonico', name: 'Projeto arquitetônico' },
        { id: 'estrutural', name: 'Projeto estrutural (fundações, pilares, vigas, lajes)' },
        { id: 'instalacoes', name: 'Projeto elétrico, hidráulico, sanitário, combate a incêndio, climatização, paisagismo, luminotécnico' },
        { id: 'memorial', name: 'Memorial descritivo, cronograma físico-financeiro e licenças' }
      ]
    },
    {
      id: 'preliminares',
      title: 'Serviços Preliminares',
      description: 'Preparação do terreno e infraestrutura inicial',
      items: [
        { id: 'limpeza', name: 'Limpeza e nivelamento do terreno' },
        { id: 'demolicoes', name: 'Demolições' },
        { id: 'locacao', name: 'Locação da obra' },
        { id: 'canteiro', name: 'Instalação de canteiro, tapumes, energia e água provisória' }
      ]
    },
    {
      id: 'fundacao',
      title: 'Fundação e Estrutura',
      description: 'Base sólida para sua construção',
      items: [
        { id: 'escavacao', name: 'Escavação, formas, armaduras, concretagem' },
        { id: 'metalica', name: 'Estrutura metálica, cura, desforma e impermeabilização' }
      ]
    },
    {
      id: 'alvenaria',
      title: 'Alvenaria e Paredes',
      description: 'Construção das vedações e estruturas',
      items: [
        { id: 'elevacao', name: 'Elevação de paredes, revestimentos, esquadrias' }
      ]
    },
    {
      id: 'instalacoes-tecnicas',
      title: 'Instalações Elétricas e Hidráulicas',
      description: 'Infraestrutura técnica da edificação',
      items: [
        { id: 'eletricas', name: 'Eletrodutos, quadros, fiações, SPDA' },
        { id: 'hidraulicas', name: 'Tubulações, reservatórios, gás e testes' }
      ]
    },
    {
      id: 'acabamentos',
      title: 'Revestimentos e Acabamentos',
      description: 'Finalização e detalhes estéticos',
      items: [
        { id: 'reboco', name: 'Reboco, pintura, porcelanato, forros, portas e janelas' }
      ]
    },
    {
      id: 'cobertura',
      title: 'Cobertura e Telhado',
      description: 'Proteção e vedação superior',
      items: [
        { id: 'telhado', name: 'Estrutura, telhas, calhas, rufos, isolamento e águas pluviais' }
      ]
    },
    {
      id: 'limpeza-entrega',
      title: 'Limpeza e Entrega',
      description: 'Finalização e entrega da obra',
      items: [
        { id: 'limpeza-final', name: 'Retirada de entulho, limpeza final e entrega técnica' }
      ]
    },
    {
      id: 'complementares',
      title: 'Serviços Complementares',
      description: 'Serviços adicionais para valorizar seu projeto',
      items: [
        { id: 'paisagismo', name: 'Paisagismo, pavimentação, muros, segurança, energia solar e áreas gourmet' }
      ]
    }
  ]

  const exportChecklist = () => {
    const checkedItemsData = Object.keys(checkedItems)
      .filter(key => checkedItems[key])
      .map(itemId => {
        const section = servicesData.find(s => s.items.some(i => i.id === itemId))
        const item = section?.items.find(i => i.id === itemId)
        const data = checklistData[itemId] || {}
        
        return {
          secao: section?.title,
          servico: item?.name,
          responsavel: data.responsavel || '',
          orcamento: data.orcamento || '',
          dataInicio: data.dataInicio || '',
          dataEntrega: data.dataEntrega || ''
        }
      })

    const csvContent = [
      ['Seção', 'Serviço', 'Responsável', 'Orçamento', 'Data Início', 'Data Entrega'],
      ...checkedItemsData.map(item => [
        item.secao,
        item.servico,
        item.responsavel,
        item.orcamento,
        item.dataInicio,
        item.dataEntrega
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', 'checklist-jms-construcoes.csv')
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Checklist completo de serviços de construção civil organizado por etapas. 
            Marque os serviços desejados e preencha os dados para seu projeto.
          </p>
          
          {/* Export Button */}
          <Button 
            onClick={exportChecklist}
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-white w-full sm:w-auto"
          >
            <span className="hidden sm:inline">Exportar Checklist Selecionado</span>
            <span className="sm:hidden">Exportar Checklist</span>
          </Button>
        </div>

        {/* Services Checklist */}
        <div className="space-y-6">
          {servicesData.map((section) => (
            <div key={section.id} id={`section-${section.id}`} className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Section Header */}
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full px-6 py-4 flex items-center justify-between bg-gradient-to-r from-primary to-blue-600 text-white hover:from-primary/90 hover:to-blue-600/90 transition-all duration-200"
            >
                <div className="text-left">
                  <h3 className="text-lg font-semibold">{section.title}</h3>
                  <p className="text-blue-100 text-sm">{section.description}</p>
                </div>
                {expandedSections[section.id] ? 
                  <ChevronDown size={24} /> : 
                  <ChevronRight size={24} />
                }
              </button>

              {/* Section Content */}
              {expandedSections[section.id] && (
                <div className="p-6 space-y-4">
                  {section.items.map((item) => (
                    <div key={item.id} className="bg-white rounded-lg p-4 border border-gray-200">
                      {/* Item Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <button
                          onClick={() => toggleCheckItem(item.id)}
                          className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                            checkedItems[item.id] 
                              ? 'bg-primary border-primary text-white' 
                              : 'border-gray-300 hover:border-primary'
                          }`}
                        >
                          {checkedItems[item.id] && <CheckCircle size={16} />}
                        </button>
                        <span className={`font-medium ${
                          checkedItems[item.id] ? 'text-primary' : 'text-gray-700'
                        }`}>
                          {item.name}
                        </span>
                      </div>

                      {/* Item Details (shown when checked) */}
                      {checkedItems[item.id] && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-100">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              <User size={14} className="inline mr-1" />
                              Responsável
                            </label>
                            <input
                              type="text"
                              value={checklistData[item.id]?.responsavel || ''}
                              onChange={(e) => updateChecklistData(item.id, 'responsavel', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                              placeholder="Nome do responsável"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              <DollarSign size={14} className="inline mr-1" />
                              Orçamento
                            </label>
                            <input
                              type="text"
                              value={checklistData[item.id]?.orcamento || ''}
                              onChange={(e) => updateChecklistData(item.id, 'orcamento', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                              placeholder="R$ 0,00"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              <Calendar size={14} className="inline mr-1" />
                              Data de Início
                            </label>
                            <input
                              type="date"
                              value={checklistData[item.id]?.dataInicio || ''}
                              onChange={(e) => updateChecklistData(item.id, 'dataInicio', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              <Calendar size={14} className="inline mr-1" />
                              Data de Entrega
                            </label>
                            <input
                              type="date"
                              value={checklistData[item.id]?.dataEntrega || ''}
                              onChange={(e) => updateChecklistData(item.id, 'dataEntrega', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-12 bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Resumo do Checklist
            </h3>
            <p className="text-gray-600 mb-6">
              {Object.values(checkedItems).filter(Boolean).length} serviços selecionados de {
                servicesData.reduce((total, section) => total + section.items.length, 0)
              } disponíveis
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={exportChecklist}
                className="bg-primary hover:bg-primary/90 text-white"
                disabled={Object.values(checkedItems).filter(Boolean).length === 0}
              >
                Exportar Checklist Completo
              </Button>
              <Button 
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white"
                onClick={() => window.open('https://wa.me/5548910448622?text=Olá! Gostaria de discutir meu projeto de construção.', '_blank')}
              >
                Discutir Projeto no WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
