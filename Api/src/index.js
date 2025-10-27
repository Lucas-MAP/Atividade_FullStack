// api/index.js
require('dotenv').config();      // lê variáveis do arquivo .env (local dev)
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());                // permite que o front (localhost) acesse a API

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI; // vem do .env — NÃO comitar esse arquivo

// conectar ao MongoDB (com tratamento de erro simples)
mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Erro ao conectar MongoDB:', err));

// Modelo (estrutura dos documentos)
const Info = mongoose.model('Info', {
  nome_peca: String,
  codigo_peca: String,
  image_URL: String,
  local_url: String,
});

// Rotas simples (CRUD básico)
app.get('/infos', async (req, res) => {
  const items = await Info.find();
  res.json(items);
});

app.get('/infos/:id', async (req, res) => {
  const item = await Info.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Não encontrado' });
  res.json(item);
});

app.post('/infos', async (req, res) => {
  try {
    const nova = new Info(req.body);
    await nova.save();
    res.status(201).json(nova);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao salvar', details: err });
  }
});

app.put('/infos/:id', async (req, res) => {
  const updated = await Info.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete('/infos/:id', async (req, res) => {
  await Info.findByIdAndDelete(req.params.id);
  res.status(204).end();
});

app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));

app.get('/', (req, res) => {
  res.send('🌐 API de Peças - Servidor funcionando! Use /infos para acessar os dados.');
});

