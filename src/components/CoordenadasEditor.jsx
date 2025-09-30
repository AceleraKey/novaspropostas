import { useState, useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { MapPin, Plus, Trash2, Edit3, MousePointer, Undo2, Redo2, Download } from 'lucide-react'

const CoordenadasEditor = ({ 
  plantaBaixaUrl, 
  ambientes = [], 
  coordenadasAmbientes = {},
  onCoordenadasChange,
  onAmbienteUpdate
}) => {
  const [selectedEnv, setSelectedEnv] = useState(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [currentPolygon, setCurrentPolygon] = useState([])
  const [tempPoint, setTempPoint] = useState(null)
  const [history, setHistory] = useState([])
  const [redoStack, setRedoStack] = useState([])
  const [draggedPointIndex, setDraggedPointIndex] = useState(-1)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [snapInfo, setSnapInfo] = useState(null)
  
  const canvasRef = useRef(null)
  const imageRef = useRef(null)
  const HANDLE_RADIUS = 3

  const handleImageLoad = () => {
    if (canvasRef.current && imageRef.current) {
      const canvas = canvasRef.current
      const img = imageRef.current
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      redrawCanvas()
    }
  }

  const saveState = () => {
    setRedoStack([])
    const newState = {
      ambientes: [...ambientes],
      coordenadas: { ...coordenadasAmbientes }
    }
    setHistory(prev => {
      const newHistory = [...prev, newState]
      if (newHistory.length > 20) {
        newHistory.shift()
      }
      return newHistory
    })
  }

  const undo = () => {
    if (history.length > 1) {
      const currentState = history[history.length - 1]
      setRedoStack(prev => [...prev, currentState])
      setHistory(prev => prev.slice(0, -1))
      const previousState = history[history.length - 2]
      if (previousState) {
        // Aplicar estado anterior
        Object.entries(previousState.coordenadas).forEach(([id, coords]) => {
          onCoordenadasChange(id, coords)
        })
      }
    }
  }

  const redo = () => {
    if (redoStack.length > 0) {
      const nextState = redoStack[redoStack.length - 1]
      setRedoStack(prev => prev.slice(0, -1))
      setHistory(prev => [...prev, nextState])
      // Aplicar próximo estado
      Object.entries(nextState.coordenadas).forEach(([id, coords]) => {
        onCoordenadasChange(id, coords)
      })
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
    
    // Desenhar snap guides se ativo
    if (snapInfo) {
      ctx.strokeStyle = 'rgba(124, 58, 237, 0.7)'
      ctx.lineWidth = 1
      ctx.setLineDash([5, 5])
      ctx.beginPath()
      if (snapInfo.axis === 'x') {
        ctx.moveTo(snapInfo.value, 0)
        ctx.lineTo(snapInfo.value, canvas.height)
      } else {
        ctx.moveTo(0, snapInfo.value)
        ctx.lineTo(canvas.width, snapInfo.value)
      }
      ctx.stroke()
      ctx.setLineDash([])
    }
    
    // Desenhar polígonos dos ambientes
    Object.entries(coordenadasAmbientes).forEach(([ambienteId, coords]) => {
      const ambiente = ambientes.find(a => a.id === ambienteId)
      if (!ambiente || !coords || !Array.isArray(coords)) return
      
      // Converter coordenadas percentuais para pixels
      const points = coords.map(coord => ({
        x: (parseFloat(coord.x) / 100) * canvas.width,
        y: (parseFloat(coord.y) / 100) * canvas.height
      }))
      
      // Definir cor baseada na seleção
      let fillColor = 'rgba(0, 0, 128, 0.5)' // Azul marinho com transparência
      let strokeColor = 'rgba(0, 0, 128, 1)'
      let lineWidth = 2
      
      if (selectedEnv && selectedEnv.id === ambienteId) {
        fillColor = 'rgba(255, 255, 0, 0.6)' // Amarelo para selecionado
        strokeColor = 'rgba(255, 0, 0, 1)' // Vermelho para borda
        lineWidth = 4
      }
      
      // Desenhar polígono
      drawPolygon(ctx, points, fillColor, strokeColor, lineWidth)
      
      // Desenhar handles se selecionado
      if (selectedEnv && selectedEnv.id === ambienteId) {
        points.forEach((point, index) => {
          ctx.beginPath()
          ctx.arc(point.x, point.y, HANDLE_RADIUS, 0, 2 * Math.PI)
          ctx.fillStyle = 'white'
          ctx.fill()
          ctx.strokeStyle = '#4F46E5'
          ctx.lineWidth = 1
          ctx.stroke()
        })
        
        // Desenhar label do ambiente
        const centerX = points.reduce((sum, p) => sum + p.x, 0) / points.length
        const centerY = points.reduce((sum, p) => sum + p.y, 0) / points.length
        ctx.font = 'bold 14px Inter'
        ctx.fillStyle = 'white'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.shadowColor = 'rgba(0, 0, 0, 0.7)'
        ctx.shadowBlur = 5
        ctx.fillText(ambiente.nome, centerX, centerY)
        ctx.shadowBlur = 0
      }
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
  }, [coordenadasAmbientes, selectedEnv, currentPolygon, tempPoint, snapInfo])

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

  const isPointInPolygon = (point, polygon) => {
    let isInside = false
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const xi = polygon[i].x, yi = polygon[i].y
      const xj = polygon[j].x, yj = polygon[j].y
      if (((yi > point.y) !== (yj > point.y)) && (point.x < (xj - xi) * (point.y - yi) / (yj - yi) + xi)) isInside = !isInside
    }
    return isInside
  }

  const handleMouseDown = (e) => {
    if (e.button !== 0) return // Only left click
    const pos = getCanvasCoordinates(e)
    let clickedOnSomething = false
    setDraggedPointIndex(-1)
    setIsDragging(false)

    // Verificar se clicou em um handle
    for (const [ambienteId, coords] of Object.entries(coordenadasAmbientes)) {
      if (!coords || !Array.isArray(coords)) continue
      
      const points = coords.map(coord => ({
        x: (parseFloat(coord.x) / 100) * canvasRef.current.width,
        y: (parseFloat(coord.y) / 100) * canvasRef.current.height
      }))
      
      for (let i = 0; i < points.length; i++) {
        const dist = Math.sqrt((pos.x - points[i].x)**2 + (pos.y - points[i].y)**2)
        if (dist <= HANDLE_RADIUS * 2) {
          const ambiente = ambientes.find(a => a.id === ambienteId)
          setSelectedEnv(ambiente)
          setDraggedPointIndex(i)
          clickedOnSomething = true
          break
        }
      }
      if (clickedOnSomething) break
      
      // Verificar se clicou dentro do polígono
      if (isPointInPolygon(pos, points)) {
        const ambiente = ambientes.find(a => a.id === ambienteId)
        setSelectedEnv(ambiente)
        setIsDragging(true)
        setDragStart(pos)
        clickedOnSomething = true
        break
      }
    }
    
    if (!clickedOnSomething) {
      setSelectedEnv(null)
    }
  }

  const handleMouseMove = (e) => {
    if (!selectedEnv) return
    const pos = getCanvasCoordinates(e)
    setSnapInfo(null)
    
    if (draggedPointIndex > -1) {
      // Lógica de snap para pontos
      const coords = coordenadasAmbientes[selectedEnv.id]
      if (!coords || !Array.isArray(coords)) return
      
      const points = coords.map(coord => ({
        x: (parseFloat(coord.x) / 100) * canvasRef.current.width,
        y: (parseFloat(coord.y) / 100) * canvasRef.current.height
      }))
      
      let tempPos = { x: pos.x, y: pos.y }
      const snapThreshold = 5
      
      const prevIndex = (draggedPointIndex - 1 + points.length) % points.length
      const nextIndex = (draggedPointIndex + 1) % points.length
      const prevPoint = points[prevIndex]
      const nextPoint = points[nextIndex]
      
      // Snap X
      if (Math.abs(tempPos.x - prevPoint.x) < snapThreshold) { 
        tempPos.x = prevPoint.x
        setSnapInfo({ axis: 'x', value: prevPoint.x })
      }
      if (Math.abs(tempPos.x - nextPoint.x) < snapThreshold) { 
        tempPos.x = nextPoint.x
        setSnapInfo({ axis: 'x', value: nextPoint.x })
      }
      // Snap Y
      if (Math.abs(tempPos.y - prevPoint.y) < snapThreshold) { 
        tempPos.y = prevPoint.y
        setSnapInfo({ axis: 'y', value: prevPoint.y })
      }
      if (Math.abs(tempPos.y - nextPoint.y) < snapThreshold) { 
        tempPos.y = nextPoint.y
        setSnapInfo({ axis: 'y', value: nextPoint.y })
      }
      
      // Atualizar coordenadas
      const newCoords = [...coords]
      newCoords[draggedPointIndex] = {
        x: `${((tempPos.x / canvasRef.current.width) * 100).toFixed(1)}%`,
        y: `${((tempPos.y / canvasRef.current.height) * 100).toFixed(1)}%`
      }
      
      onCoordenadasChange(selectedEnv.id, newCoords)
    } else if (isDragging) {
      // Mover todo o polígono
      const coords = coordenadasAmbientes[selectedEnv.id]
      if (!coords || !Array.isArray(coords)) return
      
      const dx = pos.x - dragStart.x
      const dy = pos.y - dragStart.y
      
      const newCoords = coords.map(coord => {
        const newX = ((parseFloat(coord.x) / 100) * canvasRef.current.width + dx) / canvasRef.current.width * 100
        const newY = ((parseFloat(coord.y) / 100) * canvasRef.current.height + dy) / canvasRef.current.height * 100
        return {
          x: `${newX.toFixed(1)}%`,
          y: `${newY.toFixed(1)}%`
        }
      })
      
      onCoordenadasChange(selectedEnv.id, newCoords)
      setDragStart(pos)
    }
  }

  const handleMouseUp = () => {
    if (draggedPointIndex > -1 || isDragging) {
      saveState()
    }
    setDraggedPointIndex(-1)
    setIsDragging(false)
    setSnapInfo(null)
  }

  const handleDoubleClick = (e) => {
    if (!selectedEnv) return
    const pos = getCanvasCoordinates(e)
    const coords = coordenadasAmbientes[selectedEnv.id]
    if (!coords || !Array.isArray(coords)) return
    
    // Encontrar a aresta mais próxima para adicionar ponto
    let closestEdgeIndex = -1
    let minDistance = Infinity
    
    for (let i = 0; i < coords.length; i++) {
      const p1 = {
        x: (parseFloat(coords[i].x) / 100) * canvasRef.current.width,
        y: (parseFloat(coords[i].y) / 100) * canvasRef.current.height
      }
      const p2 = {
        x: (parseFloat(coords[(i + 1) % coords.length].x) / 100) * canvasRef.current.width,
        y: (parseFloat(coords[(i + 1) % coords.length].y) / 100) * canvasRef.current.height
      }
      
      const l2 = (p1.x - p2.x)**2 + (p1.y - p2.y)**2
      if (l2 === 0) continue
      
      let t = Math.max(0, Math.min(1, ((pos.x - p1.x) * (p2.x - p1.x) + (pos.y - p1.y) * (p2.y - p1.y)) / l2))
      const projection = { x: p1.x + t * (p2.x - p1.x), y: p1.y + t * (p2.y - p1.y) }
      const dist = Math.sqrt((pos.x - projection.x)**2 + (pos.y - projection.y)**2)
      
      if (dist < minDistance) {
        minDistance = dist
        closestEdgeIndex = i
      }
    }
    
    if (closestEdgeIndex > -1) {
      const newPoint = {
        x: `${((pos.x / canvasRef.current.width) * 100).toFixed(1)}%`,
        y: `${((pos.y / canvasRef.current.height) * 100).toFixed(1)}%`
      }
      
      const newCoords = [...coords]
      newCoords.splice(closestEdgeIndex + 1, 0, newPoint)
      
      onCoordenadasChange(selectedEnv.id, newCoords)
      saveState()
    }
  }

  const handleRightClick = (e) => {
    e.preventDefault()
    if (!selectedEnv) return
    
    const pos = getCanvasCoordinates(e)
    const coords = coordenadasAmbientes[selectedEnv.id]
    if (!coords || !Array.isArray(coords)) return
    
    const points = coords.map(coord => ({
      x: (parseFloat(coord.x) / 100) * canvasRef.current.width,
      y: (parseFloat(coord.y) / 100) * canvasRef.current.height
    }))
    
    for (let i = 0; i < points.length; i++) {
      const dist = Math.sqrt((pos.x - points[i].x)**2 + (pos.y - points[i].y)**2)
      if (dist <= HANDLE_RADIUS * 2) {
        if (coords.length > 3) {
          const newCoords = [...coords]
          newCoords.splice(i, 1)
          onCoordenadasChange(selectedEnv.id, newCoords)
          saveState()
        } else {
          alert("Um ambiente precisa ter no mínimo 3 pontos.")
        }
        return
      }
    }
  }

  const addNewEnvironment = () => {
    const newEnv = {
      id: `ambiente-${Date.now()}`,
      nome: `Novo Ambiente ${ambientes.length + 1}`,
      circuitos: 0,
      tvs: 0,
      ar_condicionados: 0,
      smartpads_originais: 0,
      smartpads_incluidos: false,
      caixas_som: 0,
      tem_subwoofer: null
    }
    
    const centerX = canvasRef.current.width / 2
    const centerY = canvasRef.current.height / 2
    const size = 50
    
    const coords = [
      { x: `${(((centerX - size) / canvasRef.current.width) * 100).toFixed(1)}%`, y: `${(((centerY - size) / canvasRef.current.height) * 100).toFixed(1)}%` },
      { x: `${(((centerX + size) / canvasRef.current.width) * 100).toFixed(1)}%`, y: `${(((centerY - size) / canvasRef.current.height) * 100).toFixed(1)}%` },
      { x: `${(((centerX + size) / canvasRef.current.width) * 100).toFixed(1)}%`, y: `${(((centerY + size) / canvasRef.current.height) * 100).toFixed(1)}%` },
      { x: `${(((centerX - size) / canvasRef.current.width) * 100).toFixed(1)}%`, y: `${(((centerY + size) / canvasRef.current.height) * 100).toFixed(1)}%` }
    ]
    
    // Adicionar ambiente à lista
    const newAmbientes = [...ambientes, newEnv]
    onCoordenadasChange(newEnv.id, coords)
    setSelectedEnv(newEnv)
    saveState()
  }

  const deleteEnvironment = (envId) => {
    onCoordenadasChange(envId, null)
    if (selectedEnv && selectedEnv.id === envId) {
      setSelectedEnv(null)
    }
    saveState()
  }

  const generateCoordinatesJSON = () => {
    const data = {
      ambientes: Object.entries(coordenadasAmbientes).map(([ambienteId, coords]) => {
        const ambiente = ambientes.find(a => a.id === ambienteId)
        return {
          nome: ambiente?.nome || 'Ambiente',
          coordenadas: coords || []
        }
      })
    }
    
    const jsonString = JSON.stringify(data, null, 2)
    const blob = new Blob([jsonString], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'coordenadas-ambientes.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (!plantaBaixaUrl) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Editor de Coordenadas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500">
            <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Nenhuma planta baixa carregada</p>
            <p className="text-sm">Faça upload de uma planta baixa para editar coordenadas</p>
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
              Editor de Coordenadas Precisas
            </CardTitle>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={undo}
                disabled={history.length <= 1}
              >
                <Undo2 className="h-4 w-4 mr-2" />
                Desfazer
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={redo}
                disabled={redoStack.length === 0}
              >
                <Redo2 className="h-4 w-4 mr-2" />
                Refazer
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={addNewEnvironment}
              >
                <Plus className="h-4 w-4 mr-2" />
                Adicionar Ambiente
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={generateCoordinatesJSON}
              >
                <Download className="h-4 w-4 mr-2" />
                Exportar JSON
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-medium mb-2">Instruções de Uso</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• <strong>Clique</strong> em um ambiente para selecioná-lo</li>
              <li>• <strong>Arraste</strong> os pontos brancos para ajustar a forma</li>
              <li>• <strong>Duplo clique</strong> em uma aresta para adicionar ponto</li>
              <li>• <strong>Clique direito</strong> em um ponto para removê-lo</li>
              <li>• <strong>Arraste</strong> o polígono para movê-lo</li>
            </ul>
          </div>
          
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
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onDoubleClick={handleDoubleClick}
              onContextMenu={handleRightClick}
            />
          </div>
          
          {/* Lista de ambientes */}
          <div className="mt-4">
            <h3 className="font-medium mb-2">Ambientes Mapeados</h3>
            <div className="space-y-2">
              {Object.entries(coordenadasAmbientes).map(([ambienteId, coords]) => {
                const ambiente = ambientes.find(a => a.id === ambienteId)
                if (!ambiente) return null
                
                const isSelected = selectedEnv && selectedEnv.id === ambienteId
                
                return (
                  <div 
                    key={ambienteId} 
                    className={`flex items-center justify-between p-2 rounded border-2 cursor-pointer transition-all ${
                      isSelected 
                        ? 'border-yellow-400 bg-yellow-50' 
                        : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                    }`}
                    onClick={() => setSelectedEnv(ambiente)}
                  >
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-4 h-4 rounded border-2"
                        style={{
                          backgroundColor: isSelected ? 'rgba(255, 255, 0, 0.6)' : 'rgba(0, 0, 128, 0.5)',
                          borderColor: isSelected ? 'rgba(255, 0, 0, 1)' : 'rgba(0, 0, 128, 1)'
                        }}
                      />
                      <span className="font-medium">{ambiente.nome}</span>
                      <span className="text-xs text-gray-500">
                        ({coords.length} pontos)
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteEnvironment(ambienteId)
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                )
              })}
            </div>
            
            {Object.keys(coordenadasAmbientes).length === 0 && (
              <p className="text-sm text-gray-500 italic">
                Nenhum ambiente mapeado ainda. Clique em "Adicionar Ambiente" para começar.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CoordenadasEditor
