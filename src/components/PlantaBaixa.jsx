import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { MapPin, Plus, Trash2, Edit3, MousePointer, Lightbulb, Tablet, Tv, Snowflake, Volume2, Move } from 'lucide-react'

const PlantaBaixa = ({ 
  plantaBaixaUrl, 
  ambientes = [], 
  coordenadasAmbientes = {},
  selectedAutomacao = new Set(),
  selectedSom = new Set(),
  onCoordenadasChange,
  onAmbienteUpdate
}) => {
  const [isEditMode, setIsEditMode] = useState(false)
  const [selectedAmbiente, setSelectedAmbiente] = useState(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [currentPolygon, setCurrentPolygon] = useState([])
  const [tempPoint, setTempPoint] = useState(null)
  const [editingField, setEditingField] = useState(null)
  const [editValues, setEditValues] = useState({})
  const [highlightedAmbiente, setHighlightedAmbiente] = useState(null)
  const [isMoving, setIsMoving] = useState(false)
  const [moveOffset, setMoveOffset] = useState({ x: 0, y: 0 })
  const canvasRef = useRef(null)
  const imageRef = useRef(null)

  const handleImageLoad = () => {
    if (canvasRef.current && imageRef.current) {
      const canvas = canvasRef.current
      const img = imageRef.current
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      redrawCanvas()
    }
  }

  const drawPolygon = (ctx, points, fillColor, strokeColor, lineWidth = 2) => {
    if (points.length < 3) return
    
    ctx.beginPath()
    ctx.moveTo(points[0].x, points[0].y)
    
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y)
    }
    
    ctx.closePath()
    ctx.fillStyle = fillColor
    ctx.fill()
    ctx.strokeStyle = strokeColor
    ctx.lineWidth = lineWidth
    ctx.stroke()
  }

  const redrawCanvas = () => {
    if (!canvasRef.current || !imageRef.current) return
    
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const img = imageRef.current
    
    // Limpar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Desenhar polígonos dos ambientes - apenas os selecionados
    Object.entries(coordenadasAmbientes).forEach(([ambienteId, coords]) => {
      const ambiente = ambientes.find(a => a.id === ambienteId)
      if (!ambiente || !coords || !Array.isArray(coords)) return
      
      const isSelectedAutomacao = selectedAutomacao.has(ambienteId)
      const isSelectedSom = selectedSom.has(ambienteId)
      
      // Só desenhar se o ambiente estiver selecionado
      if (!isSelectedAutomacao && !isSelectedSom) return
      
      // Definir cor baseada na seleção - azul marinho com transparência
      let fillColor = 'rgba(0, 0, 128, 0.5)' // Azul marinho com 50% transparência
      let strokeColor = 'rgba(0, 0, 128, 1)' // Azul marinho sólido
      let lineWidth = 2
      
      // Destacar ambiente selecionado
      if (highlightedAmbiente === ambienteId) {
        fillColor = 'rgba(255, 255, 0, 0.6)' // Amarelo para selecionado
        strokeColor = 'rgba(255, 0, 0, 1)' // Vermelho para borda
        lineWidth = 4
      } else if (isSelectedAutomacao && isSelectedSom) {
        fillColor = 'rgba(147, 51, 234, 0.5)' // Roxo para ambos
        strokeColor = 'rgba(147, 51, 234, 1)'
      } else if (isSelectedAutomacao) {
        fillColor = ambiente.highlight 
          ? 'rgba(202, 138, 4, 0.5)' // Amarelo para highlight
          : 'rgba(0, 0, 128, 0.5)' // Azul marinho para automação
        strokeColor = ambiente.highlight ? 'rgba(202, 138, 4, 1)' : 'rgba(0, 0, 128, 1)'
      } else if (isSelectedSom) {
        fillColor = 'rgba(107, 33, 168, 0.5)' // Roxo para som
        strokeColor = 'rgba(107, 33, 168, 1)'
      }
      
      // Converter coordenadas percentuais para pixels
      const points = coords.map(coord => ({
        x: (parseFloat(coord.x) / 100) * canvas.width,
        y: (parseFloat(coord.y) / 100) * canvas.height
      }))
      
      // Desenhar polígono
      drawPolygon(ctx, points, fillColor, strokeColor, lineWidth)
      
      // Calcular centro do polígono para o label
      const centerX = points.reduce((sum, p) => sum + p.x, 0) / points.length
      const centerY = points.reduce((sum, p) => sum + p.y, 0) / points.length
      
      // Desenhar label do ambiente
      ctx.fillStyle = strokeColor
      ctx.font = 'bold 12px Arial'
      ctx.textAlign = 'center'
      ctx.fillText(ambiente.nome, centerX, centerY)
    })
    
    // Desenhar polígono temporário durante o desenho
    if (currentPolygon.length > 0) {
      const tempPoints = [...currentPolygon]
      if (tempPoint) {
        tempPoints.push(tempPoint)
      }
      
      if (tempPoints.length >= 3) {
        drawPolygon(ctx, tempPoints, 'rgba(59, 130, 246, 0.3)', 'rgba(59, 130, 246, 1)')
      }
      
      // Desenhar pontos do polígono
      ctx.fillStyle = 'rgba(59, 130, 246, 1)'
      tempPoints.forEach(point => {
        ctx.beginPath()
        ctx.arc(point.x, point.y, 4, 0, 2 * Math.PI)
        ctx.fill()
      })
      
      // Desenhar linhas entre pontos
      if (tempPoints.length > 1) {
        ctx.strokeStyle = 'rgba(59, 130, 246, 1)'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(tempPoints[0].x, tempPoints[0].y)
        for (let i = 1; i < tempPoints.length; i++) {
          ctx.lineTo(tempPoints[i].x, tempPoints[i].y)
        }
        if (tempPoint) {
          ctx.lineTo(tempPoint.x, tempPoint.y)
        }
        ctx.stroke()
      }
    }
  }

  useEffect(() => {
    redrawCanvas()
  }, [coordenadasAmbientes, selectedAutomacao, selectedSom, currentPolygon, tempPoint, highlightedAmbiente])

  const getCanvasCoordinates = (e) => {
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    }
  }

  const handleCanvasMouseDown = (e) => {
    if (!isEditMode || !selectedAmbiente) return
    
    const coords = getCanvasCoordinates(e)
    setIsDrawing(true)
    
    // Adicionar ponto ao polígono atual
    setCurrentPolygon(prev => [...prev, coords])
  }

  const handleCanvasMouseMove = (e) => {
    if (!isDrawing) return
    
    const coords = getCanvasCoordinates(e)
    setTempPoint(coords)
  }

  const handleCanvasMouseUp = (e) => {
    if (!isDrawing) return
    
    setIsDrawing(false)
    setTempPoint(null)
  }

  const finishPolygon = () => {
    if (currentPolygon.length >= 3 && selectedAmbiente) {
      // Converter coordenadas de pixels para percentuais
      const canvas = canvasRef.current
      const percentualCoords = currentPolygon.map(point => ({
        x: `${((point.x / canvas.width) * 100).toFixed(1)}%`,
        y: `${((point.y / canvas.height) * 100).toFixed(1)}%`
      }))
      
      onCoordenadasChange(selectedAmbiente, percentualCoords)
    }
    
    setCurrentPolygon([])
    setSelectedAmbiente(null)
  }

  const cancelPolygon = () => {
    setCurrentPolygon([])
    setTempPoint(null)
    setSelectedAmbiente(null)
  }

  const removeAmbienteCoordenadas = (ambienteId) => {
    onCoordenadasChange(ambienteId, null)
  }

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
    
    if (onAmbienteUpdate) {
      onAmbienteUpdate(ambienteId, field, newValue)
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

  const renderEditableField = (ambiente, field, value, icon, label) => {
    const fieldKey = `${ambiente.id}-${field}`
    const isEditing = editingField === fieldKey
    const currentValue = editValues[fieldKey] !== undefined ? editValues[fieldKey] : value
    const isValid = currentValue >= 0 && currentValue <= 20
    
    if (isEditing) {
      return (
        <div className="flex items-center gap-1">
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
            className={`h-6 text-xs w-12 ${!isValid ? 'border-red-500' : ''}`}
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
            className="h-6 w-6 p-0 text-green-600 hover:text-green-700"
            onClick={() => isValid && saveEdit(ambiente.id, field)}
            disabled={!isValid}
          >
            ✓
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
            onClick={() => cancelEdit(ambiente.id, field)}
          >
            ✗
          </Button>
        </div>
      )
    }
    
    return (
      <div className="flex items-center gap-1 group">
        {icon}
        <span className="text-xs">{value} {label}</span>
        <Button
          size="sm"
          variant="ghost"
          className="h-4 w-4 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => startEditing(ambiente.id, field, value)}
          title={`Editar ${label.toLowerCase()}`}
        >
          <Edit3 className="h-3 w-3" />
        </Button>
      </div>
    )
  }

  if (!plantaBaixaUrl) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Planta Baixa
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Nenhuma planta baixa carregada</p>
            <p className="text-sm">Faça upload de uma planta baixa para mapear os ambientes</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Mapeamento de Ambientes
            </CardTitle>
            <Button
              variant={isEditMode ? "destructive" : "outline"}
              size="sm"
              onClick={() => {
                setIsEditMode(!isEditMode)
                setSelectedAmbiente(null)
              }}
            >
              <Edit3 className="h-4 w-4 mr-2" />
              {isEditMode ? 'Sair do Modo Edição' : 'Editar Coordenadas'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isEditMode && (
            <div className="mb-4 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium mb-2">Modo de Edição Ativo</h3>
              <p className="text-sm text-gray-600 mb-3">
                Selecione um ambiente abaixo e depois clique em múltiplos pontos na planta para criar um polígono.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                {ambientes.map(ambiente => (
                  <Button
                    key={ambiente.id}
                    variant={selectedAmbiente === ambiente.id ? "default" : "outline"}
                    size="sm"
                    className="text-xs"
                    onClick={() => {
                      if (selectedAmbiente === ambiente.id) {
                        setSelectedAmbiente(null)
                      } else {
                        setSelectedAmbiente(ambiente.id)
                        setCurrentPolygon([])
                      }
                    }}
                  >
                    {ambiente.nome}
                  </Button>
                ))}
              </div>
              
              {selectedAmbiente && (
                <div className="mt-3 p-3 bg-white rounded border">
                  <p className="text-sm text-blue-600 mb-2">
                    <MousePointer className="h-4 w-4 inline mr-1" />
                    Clique em múltiplos pontos na planta para criar o polígono do ambiente: {ambientes.find(a => a.id === selectedAmbiente)?.nome}
                  </p>
                  <p className="text-xs text-gray-500 mb-3">
                    Pontos adicionados: {currentPolygon.length} (mínimo 3 para finalizar)
                  </p>
                  
                  {currentPolygon.length >= 3 && (
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={finishPolygon}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        Finalizar Polígono
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={cancelPolygon}
                      >
                        Cancelar
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
          
          <div className="relative border rounded-lg overflow-hidden">
            <img
              ref={imageRef}
              src={plantaBaixaUrl}
              alt="Planta Baixa"
              className="w-full h-auto"
              onLoad={handleImageLoad}
            />
            <canvas
              ref={canvasRef}
              className="absolute top-0 left-0 w-full h-full cursor-crosshair"
              onMouseDown={handleCanvasMouseDown}
              onMouseMove={handleCanvasMouseMove}
              onMouseUp={handleCanvasMouseUp}
              style={{ pointerEvents: isEditMode ? 'auto' : 'none' }}
            />
          </div>
          
          {/* Lista de ambientes com quantitativos */}
          <div className="mt-4">
            <h3 className="font-medium mb-2">Ambientes e Quantitativos</h3>
            <div className="space-y-3">
              {ambientes.map(ambiente => {
                const coords = coordenadasAmbientes[ambiente.id]
                const isSelectedAutomacao = selectedAutomacao.has(ambiente.id)
                const isSelectedSom = selectedSom.has(ambiente.id)
                const isHighlighted = highlightedAmbiente === ambiente.id
                
                return (
                  <div 
                    key={ambiente.id} 
                    className={`p-3 rounded-lg border-2 transition-all cursor-pointer ${
                      isHighlighted 
                        ? 'border-yellow-400 bg-yellow-50' 
                        : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                    }`}
                    onClick={() => {
                      if (coords) {
                        setHighlightedAmbiente(isHighlighted ? null : ambiente.id)
                      }
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-4 h-4 rounded border-2"
                          style={{
                            backgroundColor: isSelectedAutomacao && isSelectedSom 
                              ? 'rgba(147, 51, 234, 0.4)'
                              : isSelectedAutomacao 
                                ? (ambiente.highlight ? 'rgba(202, 138, 4, 0.4)' : 'rgba(0, 0, 128, 0.4)')
                                : isSelectedSom 
                                  ? 'rgba(107, 33, 168, 0.4)'
                                  : 'rgba(0, 0, 128, 0.3)',
                            borderColor: isSelectedAutomacao && isSelectedSom 
                              ? 'rgba(147, 51, 234, 1)'
                              : isSelectedAutomacao 
                                ? (ambiente.highlight ? 'rgba(202, 138, 4, 1)' : 'rgba(0, 0, 128, 1)')
                                : isSelectedSom 
                                  ? 'rgba(107, 33, 168, 1)'
                                  : 'rgba(0, 0, 128, 0.8)'
                          }}
                        />
                        <span className="font-medium">{ambiente.nome}</span>
                        {coords && (
                          <span className="text-xs text-gray-500">
                            ({coords.length} pontos)
                          </span>
                        )}
                      </div>
                      <div className="flex gap-1">
                        {coords && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-6 w-6 p-0"
                            onClick={(e) => {
                              e.stopPropagation()
                              setHighlightedAmbiente(isHighlighted ? null : ambiente.id)
                            }}
                            title="Selecionar na planta"
                          >
                            <Move className="h-3 w-3" />
                          </Button>
                        )}
                        {isEditMode && coords && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
                            onClick={(e) => {
                              e.stopPropagation()
                              removeAmbienteCoordenadas(ambiente.id)
                            }}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="space-y-1">
                        <div className="font-medium text-gray-700">Automação:</div>
                        {renderEditableField(ambiente, 'circuitos', ambiente.circuitos, <Lightbulb className="h-3 w-3" />, 'Circuitos')}
                        {renderEditableField(ambiente, 'smartpads_originais', ambiente.smartpads_originais, <Tablet className="h-3 w-3" />, 'Smartpads')}
                        {renderEditableField(ambiente, 'tvs', ambiente.tvs, <Tv className="h-3 w-3" />, 'TV')}
                        {renderEditableField(ambiente, 'ar_condicionados', ambiente.ar_condicionados, <Snowflake className="h-3 w-3" />, 'Ar Cond.')}
                      </div>
                      <div className="space-y-1">
                        <div className="font-medium text-gray-700">Som:</div>
                        {renderEditableField(ambiente, 'caixas_som', ambiente.caixas_som, <Volume2 className="h-3 w-3" />, 'Caixas')}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            
            {ambientes.length === 0 && (
              <p className="text-sm text-gray-500 italic">
                Nenhum ambiente importado ainda. Importe as coordenadas no formulário inicial.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default PlantaBaixa
