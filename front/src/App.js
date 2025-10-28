// front/src/App.js
import React, { useEffect, useState } from "react";
import "./App.css";
import api from "./api"; // import da conexão com o backend (Axios)

// -------------------------------------------
// COMPONENTE PRINCIPAL
// -------------------------------------------
function App() {
  // ---------------------------
  // ESTADOS (dados que mudam)
  // ---------------------------
  // Lista de peças
  const [infos, setInfos] = useState([]);
  // Controle de carregamento e erro
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Campos do formulário
  const [form, setForm] = useState({
    nome_peca: "",
    codigo_peca: "",
    image_URL: "",
    local_url: ""
  });
  // -----------------------------------
  // 1️⃣ FUNÇÃO: Buscar dados (GET)
  // -----------------------------------
  async function fetchData() {
    try {
      setLoading(true); // ativa "Carregando..."
      const response = await api.get("/infos"); // chama backend
      setInfos(response.data); // salva lista no estado
      setError(null);
    } catch (err) {
      console.error("Erro ao buscar dados:", err);
      setError("Não foi possível carregar as peças. Verifique se a API está rodando.");
    } finally {
      setLoading(false); // desativa "Carregando..."
    }
  }
  // -----------------------------------
  // 2️⃣ FUNÇÃO: Atualizar formulário
  // -----------------------------------
  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }
  // -----------------------------------
  // 3️⃣ FUNÇÃO: Enviar formulário (POST)
  // -----------------------------------
  async function handleSubmit(e) {
    e.preventDefault(); // impede reload da página
    if (!form.nome_peca || !form.codigo_peca) {
      alert("Nome e código são obrigatórios.");
      return;
    }
    try {
      const res = await api.post("/infos", form);
      setInfos(prev => [res.data, ...prev]); // adiciona nova peça na lista
      setForm({ nome_peca: "", codigo_peca: "", image_URL: "", local_url: "" }); // limpa
    } catch (err) {
      console.error("Erro ao salvar:", err);
      alert("Erro ao salvar a peça.");
    }
  }

  // -----------------------------------
  // 4️⃣ FUNÇÃO: Deletar peça (DELETE)
  // -----------------------------------
  async function handleDelete(id) {
    if (!window.confirm("Tem certeza que deseja excluir esta peça?")) return;
    try {
      await api.delete(`/infos/${id}`);
      // remove peça do estado local (não precisa recarregar)
      setInfos(prev => prev.filter(item => item._id !== id));
      alert("Peça excluída com sucesso!");
    } catch (err) {
      console.error("Erro ao excluir:", err);
      alert("Erro ao excluir a peça.");
    }
  }
  
  // -----------------------------------
  // 5️⃣ useEffect: executa ao abrir a página
  // -----------------------------------
  useEffect(() => {
    fetchData(); // carrega a lista
  }, []);
  // -----------------------------------
  // 6️⃣ RETORNO VISUAL (HTML + lógica React)
  // -----------------------------------
  return (
    <div className="container">
      <h1 className="main-title">🚗 Sistema de Peças</h1>
      {/* 🔹 FORMULÁRIO DE CADASTRO */}
      <section className="form-section">
        <h2>Adicionar Nova Peça</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <input
            name="nome_peca"
            value={form.nome_peca}
            onChange={handleChange}
            placeholder="Nome da peça (Obrigatório)"
            className="form-input"
          />
          <input
            name="codigo_peca"
            value={form.codigo_peca}
            onChange={handleChange}
            placeholder="Código da peça (Obrigatório)"
            className="form-input"
          />
          <input
            name="image_URL"
            value={form.image_URL}
            onChange={handleChange}
            placeholder="URL da imagem (Opcional)"
            className="form-input"
          />
          <input
            name="local_url"
            value={form.local_url}
            onChange={handleChange}
            placeholder="Localização física (ex: A1-02)"
            className="form-input"
          />
          <button type="submit" className="submit-button">
            Salvar Peça
          </button>
        </form>
      </section>

      {/* 🔹 LISTA DE PEÇAS */}
      <section className="list-section">
        <h2>Lista de Peças</h2>
        {/* Mensagens de status */}
        {loading && <p className="loading-message">Carregando...</p>}
        {error && <p className="error-message">{error}</p>}
        {!loading && !error && infos.length === 0 && (
          <p className="empty-message">Nenhuma peça cadastrada.</p>
        )}

        {/* Lista */}
        <ul className="item-list">
          {infos.map((item) => (
            <li key={item._id} className="item-card">
              <img src={item.image_URL} alt={`Imagem da peça ${item.nome_peca}`} className="item-img"/>
              <div className="item-details">
                <strong>{item.nome_peca}</strong>
                <p>Código: {item.codigo_peca}</p>
                <p>Local: {item.local_url || "N/A"}</p>
              </div>

              <div className="action-buttons">
                {/* Botão de edição (futuro) */}
                <button className="edit-button" disabled>
                  Editar
                </button>
                {/* Botão de exclusão */}
                <button
                  onClick={() => handleDelete(item._id)}
                  className="delete-button"
                >
                  Excluir
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
