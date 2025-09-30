import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Zap, Volume2, Tv, Snowflake, Lightbulb, Tablet, Edit3, Check, X } from 'lucide-react'

const AmbientSelector = ({ 
  ambientes = [], 
  selectedAutomacao = new Set(), 
  selectedSom = new Set(),
  onSelectionChange,
  onSmartpadToggle,
  onSubwooferToggle,
  onAmbienteUpdate
}) => {
  const [editingField, setEditingField] = useState(null)
  const [editValues, setEditValues] = useState({})
  const [changesMade, setChangesMade] = useState([])
  
  const startEditing = (ambienteId, field, currentValue) => {
    const fieldKey = `${ambienteId}-${field}`
    setEditingField(fieldKey)
    setEditValues(prev => ({
      ...prev,
      [fieldKey]: currentValue
    }))
  }
  
  const saveEdit = (ambienteId, field) => {
    const fieldKey = `${ambienteId}-${field}`
    const newValue = parseInt(editValues[fieldKey]) || 0
    
    // Encontrar o ambiente para obter o valor anterior
    const ambiente = ambientes.find(a => a.id === ambienteId)
    const oldValue = ambiente ? ambiente[field] : 0
    
    if (onAmbienteUpdate) {
      onAmbienteUpdate(ambienteId, field, newValue)
    }
    
    // Adicionar à lista de mudanças se o valor mudou
    if (oldValue !== newValue) {
      const change = {
        id: Date.now(),
        ambiente: ambiente?.nome || ambienteId,
        field: field,
        oldValue: oldValue,
        newValue: newValue,
        timestamp: new Date().toLocaleTimeString()
      }
      setChangesMade(prev => [...prev, change])
    }
    
    setEditingField(null)
    setEditValues(prev => {
      const newValues = { ...prev }
      delete newValues[fieldKey]
      return newValues
    })
  }
  
  const cancelEdit = (ambienteId, field) => {
    const fieldKey = `${ambienteId}-${field}`
    setEditingField(null)
    setEditValues(prev => {
      const newValues = { ...prev }
      delete newValues[fieldKey]
      return newValues
    })
  }
  
  const toggleSelection = (ambienteId, type) => {
    if (type === 'automacao') {
      const newSelection = new Set(selectedAutomacao)
      
      // Lógica especial para circulação (baseada no código Paulinho)
      if (ambienteId === 'circulacao') {
        const isSelected = newSelection.has('circulacao')
        const relatedId = 'circulacao-intimo'
        
        if (isSelected) {
          newSelection.delete('circulacao')
          newSelection.delete(relatedId)
        } else {
          newSelection.add('circulacao')
          newSelection.add(relatedId)
        }
      } else {
        if (newSelection.has(ambienteId)) {
          newSelection.delete(ambienteId)
        } else {
          newSelection.add(ambienteId)
        }
      }
      
      onSelectionChange('automacao', newSelection)
    } else if (type === 'som') {
      const newSelection = new Set(selectedSom)
      
      if (newSelection.has(ambienteId)) {
        newSelection.delete(ambienteId)
      } else {
        newSelection.add(ambienteId)
      }
      
      onSelectionChange('som', newSelection)
    }
  }

  const renderEditableField = (ambiente, field, value, icon, label) => {
    const fieldKey = `${ambiente.id}-${field}`
    const isEditing = editingField === fieldKey
    const currentValue = editValues[fieldKey] !== undefined ? editValues[fieldKey] : value
    const isValid = currentValue >= 0 && currentValue <= 20
    
    if (isEditing) {
      return (
        <div className="flex items-center gap-1.5">
          {icon}
          <Input
            type="number"
            min="0"
            max="20"
            value={currentValue}
            onChange={(e) => setEditValues(prev => ({
              ...prev,
              [fieldKey]: e.target.value
            }))}
            className={`h-6 text-xs w-16 ${!isValid ? 'border-red-500' : ''}`}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && isValid) {
                saveEdit(ambiente.id, field)
              } else if (e.key === 'Escape') {
                cancelEdit(ambiente.id, field)
              }
            }}
          />
          <Button
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0 text-green-600 hover:text-green-700 disabled:opacity-50"
            onClick={(e) => {
              e.stopPropagation()
              if (isValid) saveEdit(ambiente.id, field)
            }}
            disabled={!isValid}
          >
            <Check className="h-3 w-3" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
            onClick={(e) => {
              e.stopPropagation()
              cancelEdit(ambiente.id, field)
            }}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      )
    }
    
    return (
      <div className="flex items-center gap-1.5 group">
        {icon}
        <span>{value} {label}</span>
        <Button
          size="sm"
          variant="ghost"
          className="h-4 w-4 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={(e) => {
            e.stopPropagation()
            startEditing(ambiente.id, field, value)
          }}
          title={`Editar ${label.toLowerCase()}`}
        >
          <Edit3 className="h-3 w-3" />
        </Button>
      </div>
    )
  }

  const renderAmbienteCard = (ambiente, type) => {
    const isSelected = type === 'automacao' 
      ? selectedAutomacao.has(ambiente.id)
      : selectedSom.has(ambiente.id)
    
    const selectedClass = isSelected 
      ? (type === 'automacao' 
          ? (ambiente.highlight ? 'bg-yellow-600 text-white' : 'bg-blue-900 text-white')
          : 'bg-purple-700 text-white')
      : 'bg-white hover:bg-gray-50'
    
    const borderClass = isSelected 
      ? 'border-transparent' 
      : 'border-gray-200 hover:border-gray-300'

    return (
      <Card 
        key={`${ambiente.id}-${type}`}
        className={`cursor-pointer transition-all duration-200 transform hover:scale-105 ${selectedClass} ${borderClass}`}
        onClick={() => toggleSelection(ambiente.id, type)}
      >
        <CardContent className="p-4">
          <div className="flex justify-between items-start mb-3">
            <h3 className="font-semibold text-sm leading-tight">{ambiente.nome}</h3>
            <div className={`rounded-full w-5 h-5 flex items-center justify-center text-lg transition-transform ${isSelected ? 'rotate-45' : ''}`}>
              <span className={isSelected ? 'text-white' : 'text-gray-600'}>+</span>
            </div>
          </div>
          
          <div className="space-y-1.5 text-xs">
            {type === 'automacao' && (
              <>
                {renderEditableField(ambiente, 'circuitos', ambiente.circuitos, <Lightbulb className="h-3.5 w-3.5" />, 'Circuitos')}
                
                {renderEditableField(ambiente, 'smartpads_originais', ambiente.smartpads_originais, <Tablet className="h-3.5 w-3.5" />, 'Smartpads')}
                
                {renderEditableField(ambiente, 'tvs', ambiente.tvs, <Tv className="h-3.5 w-3.5" />, 'TV')}
                
                {renderEditableField(ambiente, 'ar_condicionados', ambiente.ar_condicionados, <Snowflake className="h-3.5 w-3.5" />, 'Ar Condicionado')}
              </>
            )}
            
            {type === 'som' && (
              renderEditableField(ambiente, 'caixas_som', ambiente.caixas_som, <Volume2 className="h-3.5 w-3.5" />, 'caixas de som')
            )}
          </div>
          
          {/* Controles específicos quando selecionado */}
          {isSelected && (
            <div className="mt-4 pt-3 border-t border-white/20">
              {type === 'automacao' && ambiente.smartpads_originais > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium opacity-90">SMARTPADS?</p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={!ambiente.smartpads_incluidos ? "destructive" : "outline"}
                      className="flex-1 text-xs h-7"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSmartpadToggle(ambiente.id, false)
                      }}
                    >
                      NÃO
                    </Button>
                    <Button
                      size="sm"
                      variant={ambiente.smartpads_incluidos ? "default" : "outline"}
                      className="flex-1 text-xs h-7 bg-green-600 hover:bg-green-700"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSmartpadToggle(ambiente.id, true)
                      }}
                    >
                      SIM
                    </Button>
                  </div>
                </div>
              )}
              
              {type === 'som' && (
                <div className="space-y-2">
                  <p className="text-xs font-medium opacity-90">Ambiente tem Subwoofer?</p>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant={ambiente.tem_subwoofer === false ? "destructive" : "outline"}
                      className="flex-1 text-xs h-7"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSubwooferToggle(ambiente.id, false)
                      }}
                    >
                      NÃO
                    </Button>
                    <Button
                      size="sm"
                      variant={ambiente.tem_subwoofer === true ? "default" : "outline"}
                      className="flex-1 text-xs h-7 bg-green-600 hover:bg-green-700"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSubwooferToggle(ambiente.id, true)
                      }}
                    >
                      SIM
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      {/* Resumo das Edições */}
      {editingField && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center gap-2 text-blue-800">
            <Edit3 className="h-4 w-4" />
            <span className="text-sm font-medium">Modo de Edição Ativo</span>
          </div>
          <p className="text-xs text-blue-600 mt-1">
            Clique no ícone de edição ao lado dos valores para modificá-los. Use os botões ✓ para confirmar ou ✗ para cancelar.
          </p>
        </div>
      )}

      {/* Histórico de Mudanças */}
      {changesMade.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-green-800">
              <Check className="h-4 w-4" />
              <span className="text-sm font-medium">Alterações Realizadas</span>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="text-green-600 hover:text-green-700"
              onClick={() => setChangesMade([])}
            >
              Limpar
            </Button>
          </div>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {changesMade.slice(-5).map((change) => (
              <div key={change.id} className="text-xs text-green-700 bg-green-100 rounded px-2 py-1">
                <span className="font-medium">{change.ambiente}</span>: {change.field} alterado de {change.oldValue} para {change.newValue} ({change.timestamp})
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Seção de Automação */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-blue-900 text-white p-2 rounded-lg">
            <Zap className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Automação</h2>
            <p className="text-sm text-gray-600">Selecione os ambientes para automação</p>
          </div>
          {selectedAutomacao.size > 0 && (
            <Badge variant="secondary" className="ml-auto">
              {selectedAutomacao.size} selecionado(s)
            </Badge>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ambientes.map(ambiente => renderAmbienteCard(ambiente, 'automacao'))}
        </div>
      </div>

      {/* Seção de Som */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-purple-700 text-white p-2 rounded-lg">
            <Volume2 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Sonorização</h2>
            <p className="text-sm text-gray-600">Selecione os ambientes para sonorização</p>
          </div>
          {selectedSom.size > 0 && (
            <Badge variant="secondary" className="ml-auto">
              {selectedSom.size} selecionado(s)
            </Badge>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ambientes.map(ambiente => renderAmbienteCard(ambiente, 'som'))}
        </div>
      </div>
    </div>
  )
}

export default AmbientSelector
