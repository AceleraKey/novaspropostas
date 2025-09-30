import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.jsx'
import { Volume2, Zap, Wifi, Plus, Edit3, Trash2, Save, X } from 'lucide-react'
import { TODOS_PRODUTOS, getProdutosByCategoria } from '@/data/produtos.js'

const ProdutosManager = () => {
  const [produtos, setProdutos] = useState(TODOS_PRODUTOS)
  const [editingProduto, setEditingProduto] = useState(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('sonorizacao')

  const categorias = [
    { id: 'sonorizacao', nome: 'Sonorização', icon: Volume2, color: 'text-purple-600' },
    { id: 'automacao', nome: 'Automação', icon: Zap, color: 'text-blue-600' },
    { id: 'rede', nome: 'Rede', icon: Wifi, color: 'text-green-600' }
  ]

  const subcategorias = {
    sonorizacao: ['sistema', 'caixas', 'subwoofer', 'amplificadores', 'cabos', 'servicos'],
    automacao: ['central', 'modulos', 'controle', 'interfaces', 'sensores', 'dimmers', 'servicos'],
    rede: ['switches', 'roteadores', 'access-points', 'cabos', 'patch-panels', 'racks', 'ups', 'servicos']
  }

  const handleEditProduto = (produto) => {
    setEditingProduto({ ...produto })
    setIsDialogOpen(true)
  }

  const handleSaveProduto = () => {
    if (editingProduto) {
      setProdutos(prev => ({
        ...prev,
        [activeTab]: prev[activeTab].map(produto => 
          produto.id === editingProduto.id ? editingProduto : produto
        )
      }))
      setEditingProduto(null)
      setIsDialogOpen(false)
    }
  }

  const handleAddProduto = () => {
    const newId = `produto-${Date.now()}`
    const newProduto = {
      id: newId,
      nome: '',
      categoria: activeTab,
      subcategoria: subcategorias[activeTab][0],
      preco: 0,
      descricao: '',
      especificacoes: [],
      marca: '',
      modelo: '',
      unidade: 'unidade'
    }
    setEditingProduto(newProduto)
    setIsDialogOpen(true)
  }

  const handleDeleteProduto = (produtoId) => {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      setProdutos(prev => ({
        ...prev,
        [activeTab]: prev[activeTab].filter(produto => produto.id !== produtoId)
      }))
    }
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const renderProdutosTable = (categoria) => {
    const produtosCategoria = produtos[categoria] || []
    
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Produtos de {categorias.find(c => c.id === categoria)?.nome}</h3>
          <Button onClick={handleAddProduto} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Adicionar Produto
          </Button>
        </div>

        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Marca/Modelo</TableHead>
                <TableHead>Subcategoria</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Unidade</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {produtosCategoria.map((produto) => (
                <TableRow key={produto.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{produto.nome}</div>
                      <div className="text-sm text-gray-500">{produto.descricao}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{produto.marca}</div>
                      <div className="text-sm text-gray-500">{produto.modelo}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{produto.subcategoria}</Badge>
                  </TableCell>
                  <TableCell className="font-medium">
                    {formatCurrency(produto.preco)}
                  </TableCell>
                  <TableCell>{produto.unidade}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditProduto(produto)}
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteProduto(produto.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Gerenciador de Produtos</CardTitle>
          <CardDescription>
            Gerencie o banco de dados de produtos para sonorização, automação e rede
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              {categorias.map((categoria) => {
                const IconComponent = categoria.icon
                return (
                  <TabsTrigger key={categoria.id} value={categoria.id} className="flex items-center gap-2">
                    <IconComponent className="h-4 w-4" />
                    {categoria.nome}
                  </TabsTrigger>
                )
              })}
            </TabsList>

            {categorias.map((categoria) => (
              <TabsContent key={categoria.id} value={categoria.id}>
                {renderProdutosTable(categoria.id)}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Dialog para editar/adicionar produto */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingProduto?.id?.startsWith('produto-') ? 'Adicionar Produto' : 'Editar Produto'}
            </DialogTitle>
            <DialogDescription>
              Preencha as informações do produto
            </DialogDescription>
          </DialogHeader>

          {editingProduto && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nome">Nome do Produto</Label>
                  <Input
                    id="nome"
                    value={editingProduto.nome}
                    onChange={(e) => setEditingProduto(prev => ({ ...prev, nome: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="preco">Preço (R$)</Label>
                  <Input
                    id="preco"
                    type="number"
                    step="0.01"
                    value={editingProduto.preco}
                    onChange={(e) => setEditingProduto(prev => ({ ...prev, preco: parseFloat(e.target.value) || 0 }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="marca">Marca</Label>
                  <Input
                    id="marca"
                    value={editingProduto.marca}
                    onChange={(e) => setEditingProduto(prev => ({ ...prev, marca: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="modelo">Modelo</Label>
                  <Input
                    id="modelo"
                    value={editingProduto.modelo}
                    onChange={(e) => setEditingProduto(prev => ({ ...prev, modelo: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="subcategoria">Subcategoria</Label>
                  <Select
                    value={editingProduto.subcategoria}
                    onValueChange={(value) => setEditingProduto(prev => ({ ...prev, subcategoria: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {subcategorias[editingProduto.categoria]?.map((sub) => (
                        <SelectItem key={sub} value={sub}>
                          {sub}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unidade">Unidade</Label>
                  <Select
                    value={editingProduto.unidade}
                    onValueChange={(value) => setEditingProduto(prev => ({ ...prev, unidade: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unidade">Unidade</SelectItem>
                      <SelectItem value="metro">Metro</SelectItem>
                      <SelectItem value="hora">Hora</SelectItem>
                      <SelectItem value="m2">m²</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="descricao">Descrição</Label>
                <Textarea
                  id="descricao"
                  value={editingProduto.descricao}
                  onChange={(e) => setEditingProduto(prev => ({ ...prev, descricao: e.target.value }))}
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  <X className="h-4 w-4 mr-2" />
                  Cancelar
                </Button>
                <Button onClick={handleSaveProduto}>
                  <Save className="h-4 w-4 mr-2" />
                  Salvar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default ProdutosManager
