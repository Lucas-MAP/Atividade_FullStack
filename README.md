# Atividade_FullStack

> Projeto full‑stack: API (Node.js + Express + MongoDB) + Frontend (React). Repositório com a app de gerenciamento simples de peças.

---

## Resumo

Este repositório contém dois projetos principais: a **API** (backend) e o **front** (frontend React). O objetivo é guardar, listar e gerenciar peças (CRUD) usando MongoDB como banco de dados.

### Principais tecnologias
- Backend: Node.js, Express, Mongoose (MongoDB)
- Frontend: React (create-react-app), Axios
- Deploy sugerido: Render, Vercel ou Railway

---

## Estrutura do repositório (exemplo)

```
Atividade_API/
├─ Api/            # backend (Node + Express)
│  ├─ src/
│  │  ├─ index.js
│  │  └─ .env (não comitado)
│  └─ package.json
├─ front/          # frontend React
│  ├─ public/
│  └─ src/
│     ├─ App.js
│     ├─ api.js
│     └─ App.css
├─ .gitignore
└─ README.md
```

---

## Como configurar localmente (passo a passo)

> Faça esses passos na sua máquina (cada comando é independente — execute no terminal dentro da pasta correta).

### 1) Clonar o repositório

```bash
git clone https://github.com/<seu-usuario>/<seu-repo>.git
cd Atividade_API
```

### 2) Backend (API)

```bash
cd Api/src
npm install       # instala dependências do backend
```

Crie um arquivo `.env` (na pasta do backend `Api/src`) com a string do MongoDB:

```
MONGO_URI="sua_string_de_conexao"
PORT=5000
```

> **Importante:** o `.env` NÃO deve ser comitado (já está listado no `.gitignore`).

Rodar o servidor em desenvolvimento:

```bash
node index.js
# ou usar nodemon se tiver instalado: npx nodemon index.js
```

A API estará em `http://localhost:5000` (ou porta definida no `.env`). Endpoints principais:

- `GET /infos` → listar todas as peças
- `GET /infos/:id` → pegar 1 peça por id
- `POST /infos` → criar nova peça (envie JSON)
- `PUT /infos/:id` → atualizar peça
- `DELETE /infos/:id` → deletar peça

### 3) Frontend (React)

Abra outra aba do terminal:

```bash
cd ../../front
npm install
npm start
```

O dev server do React abre em `http://localhost:3000`. A `api.js` no front deve apontar para `http://localhost:5000` durante o desenvolvimento.

---

## Como atualizar (push) para o GitHub — passo a passo simples

No diretório raiz do projeto (onde existe `.git`):

```bash
# 1) Verifica o que mudou
git status

# 2) Puxa alterações remotas para evitar conflitos
git pull origin main

# 3) Adiciona mudanças
git add .

# 4) Faz commit com mensagem clara
git commit -m "Mensagem descrevendo alterações"

# 5) Envia para o GitHub
git push origin main
```

Se der conflito no `git pull`, abra os arquivos afetados, resolva os marcadores `<<<<<<< >>>>>>>`, salve, `git add` e `git commit` novamente.

---

## Protegendo segredos: se acidentalmente comitar `.env`

Se você **por engano** comitou `.env`, remova do histórico assim:

```bash
# remove apenas do índice (cache) — mantém localmente no disco
git rm --cached Api/src/.env
git commit -m "Remove .env do repositório"
git push
```

Se a chave já vazou (push antes), altere a senha/URI no MongoDB (revogue a antiga) — **não confie em apenas apagar do git**.

---

## Aviso sobre fim de linha (LF / CRLF)

No Windows o Git às vezes mostra: `LF will be replaced by CRLF`. Isso é apenas sobre conversão de finais de linha. Para evitar mensagens ou padronizar:

```bash
# configura o Git globalmente (recomendado no Windows)
git config --global core.autocrlf true
```

Ou, se você quer que o repositório use LF (Unix) mesmo no Windows:

```bash
git config --global core.autocrlf input
```

---

## Deploy (resumo rápido)

- Backend: Render / Railway — configure variável de ambiente `MONGO_URI` no painel da plataforma.
- Frontend: Vercel / Netlify — setar `REACT_APP_API_URL` (ou ajustar `api.js`) apontando para a URL do backend.

Ao deployar, NUNCA colocar a URI do Mongo no código público; use variáveis de ambiente da plataforma.

---

## Próximos passos sugeridos

1. Implementar `PUT /infos/:id` no backend e a edição no frontend.
2. Validar entradas no backend (ex.: requisições incompletas) e retornar erros úteis.
3. Adicionar autenticação (opcional) para proteger endpoints.
4. Fazer deploy (Render / Vercel) e testar produção.

---

## Licença

Coloque a licença que quiser (MIT é uma opção simples).

