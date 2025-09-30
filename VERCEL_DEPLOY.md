# 🚀 Deploy no Vercel - Sistema de Propostas Unike

Este guia fornece instruções específicas para fazer deploy do sistema no Vercel.

## 📋 Pré-requisitos

- Conta no Vercel (gratuita)
- Repositório no GitHub, GitLab ou Bitbucket
- Node.js 18+ instalado localmente

## 🔧 Configuração Inicial

### 1. Preparação do Projeto

```bash
# Certifique-se de que o projeto está funcionando localmente
cd sistema-propostas-unike
npm install
npm run dev
```

### 2. Teste do Build

```bash
# Teste o build de produção
npm run build
npm run preview
```

## 🌐 Deploy no Vercel

### Método 1: Via Interface Web (Recomendado)

1. **Acesse**: [vercel.com](https://vercel.com)
2. **Login**: Faça login com sua conta GitHub/GitLab
3. **Import Project**: Clique em "New Project"
4. **Selecione Repositório**: Escolha o repositório do sistema
5. **Configure**:
   - Framework Preset: `Vite`
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. **Environment Variables**: Adicione as variáveis do arquivo `env.production.txt`
7. **Deploy**: Clique em "Deploy"

### Método 2: Via CLI

```bash
# Instale a CLI do Vercel
npm i -g vercel

# Faça login
vercel login

# Deploy
vercel

# Para deploy de produção
vercel --prod
```

## ⚙️ Configurações de Ambiente

### Variáveis de Ambiente no Vercel

Adicione estas variáveis no painel do Vercel:

```
VITE_APP_TITLE=Sistema de Propostas Unike
VITE_APP_VERSION=1.0.0
VITE_COMPANY_NAME=Unike Automação Premium
VITE_COMPANY_EMAIL=contato@unike.com.br
VITE_COMPANY_PHONE=(71) 99999-9999
VITE_COMPANY_WEBSITE=https://unike.com.br
VITE_COMPANY_ADDRESS=Salvador, BA
```

### Como Adicionar Variáveis:

1. Acesse o projeto no Vercel
2. Vá em **Settings** → **Environment Variables**
3. Adicione cada variável com o valor correspondente
4. Marque para **Production**, **Preview** e **Development**

## 🔄 CI/CD Automático

### Configuração do GitHub Actions

O arquivo `.github/workflows/deploy.yml` já está configurado. Para ativar:

1. **Secrets do GitHub**:
   - `VERCEL_TOKEN`: Token do Vercel
   - `VERCEL_ORG_ID`: ID da organização
   - `VERCEL_PROJECT_ID`: ID do projeto

2. **Como obter os tokens**:
   ```bash
   # Token do Vercel
   vercel --token
   
   # Org ID e Project ID
   vercel project ls
   ```

### Configuração dos Secrets:

1. Acesse o repositório no GitHub
2. Vá em **Settings** → **Secrets and variables** → **Actions**
3. Adicione os secrets necessários

## 🌍 Domínio Personalizado

### Configuração DNS

1. **Compre domínio**: Ex: `propostas.unike.com.br`
2. **Configure DNS**:
   - Adicione CNAME para `cname.vercel-dns.com`
3. **No Vercel**:
   - Vá em **Settings** → **Domains**
   - Adicione o domínio personalizado
4. **Verifique**: Aguarde propagação DNS (até 48h)

## 📊 Monitoramento

### Vercel Analytics

```bash
# Instale o pacote
npm install @vercel/analytics

# Adicione no App.jsx
import { Analytics } from '@vercel/analytics/react'

function App() {
  return (
    <>
      {/* Seu componente */}
      <Analytics />
    </>
  )
}
```

### Logs e Debug

```bash
# Ver logs do Vercel
vercel logs

# Debug local
npm run build -- --debug
```

## 🔒 Segurança

### Headers de Segurança

O arquivo `vercel.json` já inclui headers de segurança:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`

### HTTPS

- Certificado SSL automático
- Redirecionamento HTTP → HTTPS automático

## 🚨 Troubleshooting

### Problemas Comuns

1. **Build falha**:
   ```bash
   # Limpe cache
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Rotas não funcionam**:
   - Verifique se o `vercel.json` está configurado
   - Confirme se o redirect está ativo

3. **Assets não carregam**:
   - Verifique se o `base` está correto no `vite.config.js`
   - Confirme se os assets estão na pasta `public/`

### Logs de Debug

```bash
# Vercel CLI
vercel logs

# Local debug
npm run build -- --debug
```

## 📞 Suporte

Para problemas de deploy:

1. **Documentação Vercel**: [vercel.com/docs](https://vercel.com/docs)
2. **Comunidade**: [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)
3. **Suporte Técnico**: [vercel.com/support](https://vercel.com/support)

---

**✅ Deploy Concluído!**

Seu sistema estará disponível em:
- Vercel: `https://<project-name>.vercel.app`
- Domínio personalizado: `https://propostas.unike.com.br`

## 🎯 Próximos Passos

1. **Teste o sistema** em produção
2. **Configure domínio personalizado**
3. **Ative analytics** para monitoramento
4. **Configure CI/CD** para atualizações automáticas
5. **Documente** o processo para a equipe

