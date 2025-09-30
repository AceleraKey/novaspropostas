import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { Upload, Download, MapPin, CheckCircle, AlertCircle, FileText } from 'lucide-react'

const CoordenadasImporter = ({ onImportCoordenadas, onExportAmbientes, ambientes }) => {
  const [jsonInput, setJsonInput] = useState('')
  const [importStatus, setImportStatus] = useState(null)
  const [previewData, setPreviewData] = useState(null)

  const validateAndPreview = (jsonString) => {
    try {
      const data = JSON.parse(jsonString)
      
      if (!data.ambientes || !Array.isArray(data.ambientes)) {
        throw new Error('Formato inválido: deve conter um array "ambientes"')
      }

      const validatedAmbientes = data.ambientes.map(ambiente => {
        if (!ambiente.nome || !ambiente.coordenadas) {
          throw new Error(`Ambiente inválido: ${ambiente.nome || 'sem nome'}`)
        }

        if (!Array.isArray(ambiente.coordenadas)) {
          throw new Error(`Coordenadas inválidas para ${ambiente.nome}`)
        }

        const coordenadas = ambiente.coordenadas.map(coord => {
          if (!coord.x || !coord.y) {
            throw new Error(`Coordenada inválida em ${ambiente.nome}`)
          }
          return {
            x: coord.x,
            y: coord.y
          }
        })

        return {
          nome: ambiente.nome,
          coordenadas: coordenadas
        }
      })

      setPreviewData(validatedAmbientes)
      setImportStatus({ type: 'success', message: `${validatedAmbientes.length} ambientes validados com sucesso!` })
      return validatedAmbientes

    } catch (error) {
      setImportStatus({ type: 'error', message: error.message })
      setPreviewData(null)
      return null
    }
  }

  const handleJsonChange = (value) => {
    setJsonInput(value)
    if (value.trim()) {
      validateAndPreview(value)
    } else {
      setImportStatus(null)
      setPreviewData(null)
    }
  }

  const handleImport = () => {
    if (previewData && onImportCoordenadas) {
      onImportCoordenadas(previewData)
      setImportStatus({ type: 'success', message: 'Coordenadas importadas com sucesso!' })
    }
  }

  const handleExport = () => {
    if (onExportAmbientes) {
      onExportAmbientes()
    }
  }

  const exampleJson = `{
  "ambientes": [
    {
      "nome": "SALA DE ESTAR",
      "coordenadas": [
        { "x": "26.0%", "y": "40.7%" },
        { "x": "26.0%", "y": "55.8%" },
        { "x": "38.8%", "y": "55.8%" },
        { "x": "38.8%", "y": "40.7%" }
      ]
    },
    {
      "nome": "COZINHA",
      "coordenadas": [
        { "x": "39.9%", "y": "60.2%" },
        { "x": "53.7%", "y": "60.2%" },
        { "x": "53.7%", "y": "71.3%" },
        { "x": "39.9%", "y": "71.3%" }
      ]
    }
  ]
}`

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Importar Coordenadas de Ambientes
          </CardTitle>
          <CardDescription>
            Cole o JSON com as coordenadas dos ambientes para importar automaticamente
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">JSON das Coordenadas</label>
            <Textarea
              placeholder="Cole aqui o JSON com as coordenadas..."
              value={jsonInput}
              onChange={(e) => handleJsonChange(e.target.value)}
              rows={8}
              className="font-mono text-sm"
            />
          </div>

          {importStatus && (
            <Alert className={importStatus.type === 'error' ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}>
              {importStatus.type === 'error' ? (
                <AlertCircle className="h-4 w-4 text-red-600" />
              ) : (
                <CheckCircle className="h-4 w-4 text-green-600" />
              )}
              <AlertDescription className={importStatus.type === 'error' ? 'text-red-800' : 'text-green-800'}>
                {importStatus.message}
              </AlertDescription>
            </Alert>
          )}

          {previewData && (
            <div className="space-y-3">
              <h4 className="text-sm font-medium">Preview dos Ambientes:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {previewData.map((ambiente, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm font-medium">{ambiente.nome}</span>
                    <Badge variant="secondary">{ambiente.coordenadas.length} pontos</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <Button 
              onClick={handleImport}
              disabled={!previewData}
              className="flex-1"
            >
              <Upload className="h-4 w-4 mr-2" />
              Importar Coordenadas
            </Button>
            <Button 
              variant="outline"
              onClick={() => setJsonInput(exampleJson)}
            >
              <FileText className="h-4 w-4 mr-2" />
              Exemplo
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Exportar Ambientes
          </CardTitle>
          <CardDescription>
            Exporte os ambientes atuais para uma planilha ou JSON
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Button 
              onClick={handleExport}
              variant="outline"
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              Exportar para Planilha
            </Button>
            <Button 
              onClick={() => {
                const data = {
                  ambientes: ambientes.map(ambiente => ({
                    nome: ambiente.nome,
                    coordenadas: ambiente.coordenadas || []
                  }))
                }
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
                const url = URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = 'ambientes.json'
                a.click()
                URL.revokeObjectURL(url)
              }}
              variant="outline"
            >
              <FileText className="h-4 w-4 mr-2" />
              Exportar JSON
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default CoordenadasImporter
