# ⚡ Deploy Rápido - Sistema de Propostas Unike

## 🚀 Deploy em 5 Minutos

### 1. Preparação
```bash
# Clone o repositório
git clone <seu-repositorio>
cd sistema-propostas-unike

# Instale dependências
npm install

# Teste localmente
npm run dev
```

### 2. Deploy no Vercel

#### Opção A: Via Interface Web
1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Importe o repositório
4. Configure:
   - Framework: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Adicione variáveis de ambiente (veja abaixo)
6. Clique em "Deploy"

#### Opção B: Via CLI
```bash
# Instale Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

### 3. Variáveis de Ambiente

Adicione estas variáveis no Vercel:

```
VITE_APP_TITLE=Sistema de Propostas Unike
VITE_APP_VERSION=1.0.0
VITE_COMPANY_NAME=Unike Automação Premium
VITE_COMPANY_EMAIL=contato@unike.com.br
VITE_COMPANY_PHONE=(71) 99999-9999
VITE_COMPANY_WEBSITE=https://unike.com.br
VITE_COMPANY_ADDRESS=Salvador, BA
```

### 4. Domínio Personalizado (Opcional)

1. No Vercel, vá em **Settings** → **Domains**
2. Adicione seu domínio
3. Configure DNS:
   - CNAME: `cname.vercel-dns.com`

## ✅ Verificação

Após o deploy, verifique:

- [ ] Site carrega corretamente
- [ ] Formulário funciona
- [ ] Imagens carregam
- [ ] Responsividade funciona
- [ ] HTTPS está ativo

## 🔧 Troubleshooting

### Build Falha
```bash
# Limpe cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Rotas Não Funcionam
- Verifique se `vercel.json` está configurado
- Confirme se o redirect está ativo

### Assets Não Carregam
- Verifique se os arquivos estão em `public/`
- Confirme se o `base` está correto

## 📞 Suporte

- **Documentação**: [VERCEL_DEPLOY.md](./VERCEL_DEPLOY.md)
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **GitHub Issues**: [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)

---

**🎉 Deploy Concluído!**

Seu sistema estará disponível em:
- Vercel: `https://<project-name>.vercel.app`
- Domínio personalizado: `https://propostas.unike.com.br`

