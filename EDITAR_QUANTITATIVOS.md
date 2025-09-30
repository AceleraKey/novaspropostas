# ✏️ Funcionalidade de Edição de Quantitativos

## 📋 Visão Geral

A funcionalidade de edição de quantitativos permite modificar os valores de circuitos, smartpads, TVs, ar condicionados e caixas de som diretamente na interface de seleção de ambientes.

## 🎯 Campos Editáveis

### Automação
- **Circuitos**: Número de circuitos de iluminação
- **Smartpads**: Quantidade de smartpads por ambiente
- **TVs**: Número de TVs no ambiente
- **Ar Condicionados**: Quantidade de aparelhos de ar condicionado

### Sonorização
- **Caixas de Som**: Número de caixas de som por ambiente

## 🚀 Como Usar

### 1. Acessar a Edição
1. Navegue até a aba "Seleção de Ambientes"
2. Selecione um ambiente para automação ou sonorização
3. Passe o mouse sobre qualquer valor quantitativo
4. Clique no ícone de edição (✏️) que aparece

### 2. Editar Valores
1. O campo se transforma em um input numérico
2. Digite o novo valor (0-20)
3. Use os botões de ação:
   - **✓ (Verde)**: Confirmar alteração
   - **✗ (Vermelho)**: Cancelar edição

### 3. Atalhos de Teclado
- **Enter**: Confirmar alteração
- **Escape**: Cancelar edição

## 🔧 Funcionalidades

### Validação
- Valores mínimos: 0
- Valores máximos: 20
- Validação em tempo real
- Feedback visual para valores inválidos

### Histórico de Mudanças
- Lista das últimas 5 alterações
- Mostra ambiente, campo, valores anterior/novo e horário
- Botão para limpar o histórico

### Interface Intuitiva
- Modo de edição ativo com indicador visual
- Botões de ação claros
- Tooltips informativos
- Transições suaves

## 📊 Exemplo de Uso

```
Ambiente: Sala de Estar
- Circuitos: 8 → 10 (editado)
- Smartpads: 2 → 3 (editado)
- TVs: 1 → 2 (editado)
- Ar Condicionados: 1 → 1 (inalterado)
```

## 🎨 Interface

### Estados Visuais
- **Normal**: Valores exibidos com ícone de edição no hover
- **Editando**: Input numérico com botões de ação
- **Válido**: Botão de confirmação habilitado
- **Inválido**: Borda vermelha no input, botão desabilitado

### Cores e Indicadores
- **Azul**: Modo de edição ativo
- **Verde**: Alterações realizadas
- **Vermelho**: Valores inválidos ou cancelamento

## 🔄 Integração

### Callback de Atualização
```javascript
const handleAmbienteUpdate = (ambienteId, field, newValue) => {
  setAmbientes(prev => prev.map(ambiente => 
    ambiente.id === ambienteId 
      ? { ...ambiente, [field]: newValue }
      : ambiente
  ))
}
```

### Props do Componente
```javascript
<AmbientSelector
  ambientes={ambientes}
  selectedAutomacao={selectedAutomacao}
  selectedSom={selectedSom}
  onSelectionChange={handleSelectionChange}
  onSmartpadToggle={handleSmartpadToggle}
  onSubwooferToggle={handleSubwooferToggle}
  onAmbienteUpdate={handleAmbienteUpdate} // Nova prop
/>
```

## 🚨 Validações e Limitações

### Valores Aceitos
- **Mínimo**: 0
- **Máximo**: 20
- **Tipo**: Números inteiros

### Comportamento
- Valores inválidos impedem a confirmação
- Cancelamento restaura o valor original
- Mudanças são aplicadas imediatamente
- Histórico é mantido durante a sessão

## 🎯 Casos de Uso

### 1. Ajuste de Projeto
- Cliente solicita mais circuitos em um ambiente
- Arquiteto precisa de mais TVs
- Ajuste de quantidade de smartpads

### 2. Personalização
- Ambientes com necessidades específicas
- Projetos não padrão
- Adaptação a plantas baixas diferentes

### 3. Correções
- Erro na configuração inicial
- Mudança de escopo do projeto
- Ajustes pós-visita técnica

## 🔧 Manutenção

### Limpeza de Estado
- Histórico de mudanças é limpo ao recarregar
- Estado de edição é resetado ao trocar de aba
- Valores temporários são descartados ao cancelar

### Performance
- Edição inline sem re-renderização completa
- Validação local sem chamadas de API
- Estado otimizado para múltiplas edições

## 📱 Responsividade

### Mobile
- Botões de ação adaptados para touch
- Inputs com tamanho adequado
- Tooltips funcionais em dispositivos móveis

### Desktop
- Hover states para melhor UX
- Atalhos de teclado funcionais
- Interface otimizada para mouse

---

**✅ Funcionalidade Implementada com Sucesso!**

A edição de quantitativos está totalmente funcional e integrada ao sistema de propostas.
