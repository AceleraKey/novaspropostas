import { useRef, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { MapPin } from 'lucide-react'

const PlantaBaixaPreview = ({ 
  plantaBaixaUrl, 
  ambientes = [], 
  coordenadasAmbientes = {},
  selectedAutomacao = new Set(),
  selectedSom = new Set()
}) => {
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
    
    // Desenhar polígonos dos ambientes - apenas os selecionados
    Object.entries(coordenadasAmbientes).forEach(([ambienteId, coords]) => {
      const ambiente = ambientes.find(a => a.id === ambienteId)
      if (!ambiente || !coords || !Array.isArray(coords)) return
      
      const isSelectedAutomacao = selectedAutomacao.has(ambienteId)
      const isSelectedSom = selectedSom.has(ambienteId)
      
      // Só desenhar se o ambiente estiver selecionado
      if (!isSelectedAutomacao && !isSelectedSom) return
      
      // Definir cor baseada na seleção
      let fillColor = 'rgba(0, 0, 128, 0.5)' // Azul marinho com transparência
      let strokeColor = 'rgba(0, 0, 128, 1)'
      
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
      ctx.font = 'bold 10px Arial'
      ctx.textAlign = 'center'
      ctx.fillText(ambiente.nome, centerX, centerY)
    })
  }

  useEffect(() => {
    redrawCanvas()
  }, [coordenadasAmbientes, selectedAutomacao, selectedSom])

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
            <p className="text-sm">Faça upload de uma planta baixa para visualizar os ambientes</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          Planta Baixa - Visualização
        </CardTitle>
      </CardHeader>
      <CardContent>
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
            className="absolute top-0 left-0 w-full h-full"
            style={{ pointerEvents: 'none' }}
          />
        </div>
        
        {/* Legenda */}
        <div className="mt-4 grid grid-cols-2 gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border-2" style={{ backgroundColor: 'rgba(0, 0, 128, 0.4)', borderColor: 'rgba(0, 0, 128, 1)' }}></div>
            <span>Ambiente não selecionado</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border-2" style={{ backgroundColor: 'rgba(0, 0, 128, 0.4)', borderColor: 'rgba(0, 0, 128, 1)' }}></div>
            <span>Automação selecionada</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border-2" style={{ backgroundColor: 'rgba(107, 33, 168, 0.4)', borderColor: 'rgba(107, 33, 168, 1)' }}></div>
            <span>Som selecionado</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded border-2" style={{ backgroundColor: 'rgba(147, 51, 234, 0.4)', borderColor: 'rgba(147, 51, 234, 1)' }}></div>
            <span>Ambos selecionados</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default PlantaBaixaPreview
