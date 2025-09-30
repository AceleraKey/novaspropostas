import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { MapPin, Plus, Trash2, Edit3, MousePointer } from 'lucide-react'

const PlantaBaixa = ({ 
  plantaBaixaUrl, 
  ambientes = [], 
  coordenadasAmbientes = {},
  selectedAutomacao = new Set(),
  selectedSom = new Set(),
  onCoordenadasChange 
}) => {
  const [isEditMode, setIsEditMode] = useState(false)
  const [selectedAmbiente, setSelectedAmbiente] = useState(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [currentPolygon, setCurrentPolygon] = useState([])
  const [tempPoint, setTempPoint] = useState(null)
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

  const drawPolygon = (ctx, points, fillColor, strokeColor) => {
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
    ctx.lineWidth = 2
    ctx.stroke()
  }

  const redrawCanvas = () => {
    if (!canvasRef.current || !imageRef.current) return
    
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const img = imageRef.current
    
    // Limpar canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    // Desenhar polígonos dos ambientes
    Object.entries(coordenadasAmbientes).forEach(([ambienteId, coords]) => {
      const ambiente = ambientes.find(a => a.id === ambienteId)
      if (!ambiente || !coords || !Array.isArray(coords)) return
      
      const isSelectedAutomacao = selectedAutomacao.has(ambienteId)
      const isSelectedSom = selectedSom.has(ambienteId)
      
      // Definir cor baseada na seleção - azul marinho com transparência
      let fillColor = 'rgba(0, 0, 128, 0.5)' // Azul marinho com 50% transparência
      let strokeColor = 'rgba(0, 0, 128, 1)' // Azul marinho sólido
      
      if (isSelectedAutomacao && isSelectedSom) {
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
      drawPolygon(ctx, points, fillColor, strokeColor)
      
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
  }, [coordenadasAmbientes, selectedAutomacao, selectedSom, currentPolygon, tempPoint])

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
          
          {/* Lista de ambientes mapeados */}
          <div className="mt-4">
            <h3 className="font-medium mb-2">Ambientes Mapeados</h3>
            <div className="space-y-2">
              {Object.entries(coordenadasAmbientes).map(([ambienteId, coords]) => {
                const ambiente = ambientes.find(a => a.id === ambienteId)
                if (!ambiente) return null
                
                const isSelectedAutomacao = selectedAutomacao.has(ambienteId)
                const isSelectedSom = selectedSom.has(ambienteId)
                
                return (
                  <div key={ambienteId} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded border-2"
                        style={{
                          backgroundColor: isSelectedAutomacao && isSelectedSom 
                            ? 'rgba(147, 51, 234, 0.4)'
                            : isSelectedAutomacao 
                              ? (ambiente.highlight ? 'rgba(202, 138, 4, 0.4)' : 'rgba(23, 37, 84, 0.4)')
                              : isSelectedSom 
                                ? 'rgba(107, 33, 168, 0.4)'
                                : 'rgba(200, 200, 200, 0.3)',
                          borderColor: isSelectedAutomacao && isSelectedSom 
                            ? 'rgba(147, 51, 234, 1)'
                            : isSelectedAutomacao 
                              ? (ambiente.highlight ? 'rgba(202, 138, 4, 1)' : 'rgba(23, 37, 84, 1)')
                              : isSelectedSom 
                                ? 'rgba(107, 33, 168, 1)'
                                : 'rgba(100, 100, 100, 0.8)'
                        }}
                      />
                      <span className="text-sm font-medium">{ambiente.nome}</span>
                      <span className="text-xs text-gray-500">
                        {Array.isArray(coords) ? `${coords.length} pontos` : 'Coordenadas inválidas'}
                      </span>
                    </div>
                    {isEditMode && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeAmbienteCoordenadas(ambienteId)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                )
              })}
            </div>
            
            {Object.keys(coordenadasAmbientes).length === 0 && (
              <p className="text-sm text-gray-500 italic">
                Nenhum ambiente mapeado ainda. Use o modo de edição para mapear os ambientes.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default PlantaBaixa
