import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Alert, AlertDescription } from '@/components/ui/alert.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { Upload, Download, FileSpreadsheet, CheckCircle, AlertCircle, Edit3 } from 'lucide-react'

const PlanilhaImporter = ({ ambientes, onImportQuantitativos, onExportQuantitativos }) => {
  const [csvData, setCsvData] = useState('')
  const [parsedData, setParsedData] = useState([])
  const [importStatus, setImportStatus] = useState(null)
  const [editingData, setEditingData] = useState([])

  const generateCSVTemplate = () => {
    const headers = ['Ambiente', 'Circuitos', 'Smartpads', 'TVs', 'Ar Condicionados', 'Caixas de Som']
    const rows = ambientes.map(ambiente => [
      ambiente.nome,
      ambiente.circuitos || 0,
      ambiente.smartpads_originais || 0,
      ambiente.tvs || 0,
      ambiente.ar_condicionados || 0,
      ambiente.caixas_som || 0
    ])
    
    const csvContent = [headers, ...rows].map(row => 
      row.map(cell => `"${cell}"`).join(',')
    ).join('\n')
    
    return csvContent
  }

  const handleExport = () => {
    const csvContent = generateCSVTemplate()
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ambientes_quantitativos.csv'
    a.click()
    URL.revokeObjectURL(url)
    
    if (onExportQuantitativos) {
      onExportQuantitativos(csvContent)
    }
  }

  const parseCSV = (csvText) => {
    try {
      const lines = csvText.trim().split('\n')
      if (lines.length < 2) {
        throw new Error('Arquivo deve ter pelo menos um cabeçalho e uma linha de dados')
      }

      const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim())
      const expectedHeaders = ['Ambiente', 'Circuitos', 'Smartpads', 'TVs', 'Ar Condicionados', 'Caixas de Som']
      
      if (!expectedHeaders.every(header => headers.includes(header))) {
        throw new Error('Cabeçalhos inválidos. Esperado: Ambiente, Circuitos, Smartpads, TVs, Ar Condicionados, Caixas de Som')
      }

      const data = lines.slice(1).map((line, index) => {
        const values = line.split(',').map(v => v.replace(/"/g, '').trim())
        
        if (values.length !== headers.length) {
          throw new Error(`Linha ${index + 2}: número de colunas incorreto`)
        }

        const row = {}
        headers.forEach((header, i) => {
          row[header] = values[i]
        })

        // Validar e converter valores numéricos
        const numericFields = ['Circuitos', 'Smartpads', 'TVs', 'Ar Condicionados', 'Caixas de Som']
        numericFields.forEach(field => {
          const value = parseInt(row[field]) || 0
          if (value < 0 || value > 20) {
            throw new Error(`Linha ${index + 2}: ${field} deve ser um número entre 0 e 20`)
          }
          row[field] = value
        })

        return row
      })

      setParsedData(data)
      setEditingData([...data])
      setImportStatus({ type: 'success', message: `${data.length} linhas processadas com sucesso!` })
      return data

    } catch (error) {
      setImportStatus({ type: 'error', message: error.message })
      setParsedData([])
      setEditingData([])
      return null
    }
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file && file.type === 'text/csv') {
      const reader = new FileReader()
      reader.onload = (e) => {
        const csvText = e.target.result
        setCsvData(csvText)
        parseCSV(csvText)
      }
      reader.readAsText(file)
    } else {
      setImportStatus({ type: 'error', message: 'Por favor, selecione um arquivo CSV válido' })
    }
  }

  const handleTextChange = (value) => {
    setCsvData(value)
    if (value.trim()) {
      parseCSV(value)
    } else {
      setImportStatus(null)
      setParsedData([])
      setEditingData([])
    }
  }

  const handleCellEdit = (rowIndex, field, value) => {
    const newData = [...editingData]
    newData[rowIndex][field] = parseInt(value) || 0
    setEditingData(newData)
  }

  const handleImport = () => {
    if (editingData.length > 0 && onImportQuantitativos) {
      onImportQuantitativos(editingData)
      setImportStatus({ type: 'success', message: 'Quantitativos importados com sucesso!' })
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5" />
            Importar/Exportar Quantitativos
          </CardTitle>
          <CardDescription>
            Exporte os quantitativos para planilha ou importe dados de um arquivo CSV
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button onClick={handleExport} className="flex-1">
              <Download className="h-4 w-4 mr-2" />
              Exportar Planilha
            </Button>
            <div className="flex-1">
              <Input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Ou cole o conteúdo CSV aqui:</label>
            <textarea
              placeholder="Ambiente,Circuitos,Smartpads,TVs,Ar Condicionados,Caixas de Som&#10;Sala de Estar,8,2,1,1,4&#10;Cozinha,6,1,1,0,2"
              value={csvData}
              onChange={(e) => handleTextChange(e.target.value)}
              rows={6}
              className="w-full p-3 border rounded-md font-mono text-sm"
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

          {editingData.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium">Dados para Importação:</h4>
                <Badge variant="secondary">{editingData.length} ambientes</Badge>
              </div>
              
              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Ambiente</TableHead>
                      <TableHead>Circuitos</TableHead>
                      <TableHead>Smartpads</TableHead>
                      <TableHead>TVs</TableHead>
                      <TableHead>Ar Cond.</TableHead>
                      <TableHead>Caixas Som</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {editingData.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{row.Ambiente}</TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={row.Circuitos}
                            onChange={(e) => handleCellEdit(index, 'Circuitos', e.target.value)}
                            className="w-16 h-8"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={row.Smartpads}
                            onChange={(e) => handleCellEdit(index, 'Smartpads', e.target.value)}
                            className="w-16 h-8"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={row.TVs}
                            onChange={(e) => handleCellEdit(index, 'TVs', e.target.value)}
                            className="w-16 h-8"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={row['Ar Condicionados']}
                            onChange={(e) => handleCellEdit(index, 'Ar Condicionados', e.target.value)}
                            className="w-16 h-8"
                          />
                        </TableCell>
                        <TableCell>
                          <Input
                            type="number"
                            min="0"
                            max="20"
                            value={row['Caixas de Som']}
                            onChange={(e) => handleCellEdit(index, 'Caixas de Som', e.target.value)}
                            className="w-16 h-8"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <Button onClick={handleImport} className="w-full">
                <Upload className="h-4 w-4 mr-2" />
                Importar Quantitativos
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default PlanilhaImporter
