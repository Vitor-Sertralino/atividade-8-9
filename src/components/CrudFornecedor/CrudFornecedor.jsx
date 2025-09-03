import { useState } from "react";
import "./CrudFornecedor.css";

function gerarId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

const category = [
  "Materiais",
  "Serviços",
  "TI",
  "Logística",
  "Outros",
];

export default function CrudClientes() {
  const [lista, setLista] = useState([]);
  const [form, setForm] = useState({
    id: null,
    razaosocial: "",
    nomefantasia: "",
    cnpj: "",
    email: "",
    telefone: "",
    category: "",
  });

  const emEdicao = form.id !== null;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function limparForm() {
    setForm({
      id: null,
      razaosocial: "",
      nomefantasia: "",
      cnpj: "",
      email: "",
      telefone: "",
      category: "",
    });
  }

  function adicionarFornecedor() {
    const novo = { id: gerarId(), ...form, id: gerarId() };
    setLista([novo, ...lista]);
    limparForm();
  }

  function iniciarEdicao(func) {
    setForm(func);
  }

  function atualizarFornecedor() {
    const atualizada = lista.map((f) => (f.id === form.id ? { ...form } : f));
    setLista(atualizada);
    limparForm();
  }

  function removerFornecedor(id) {
    const confirmar = window.confirm("Tem certeza que deseja remover este cliente?");
    if (confirmar) {
      setLista(lista.filter((f) => f.id !== id));
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    if (emEdicao) atualizarFornecedor();
    else adicionarFornecedor();
  }

  return (
    <div className="card crud">
      <h2 className="crud__title">Gestão de Fornecedores</h2>
      <p className="crud__subtitle">CRUD simples (sem validação) com dados básicos.</p>

      <form onSubmit={onSubmit} className="crud__form">
        <div className="form-row">
          <div className="form-field">
            <label className="label">Razão Social</label>
            <input
              className="input"
              type="text"
              name="razaosocial"
              value={form.razaosocial}
              onChange={handleChange}
              placeholder="Ex.: ACME LTDA"
            />
          </div>

          <div className="form-field">
            <label className="label">Nome Fantasia</label>
            <input
              className="input"
              type="text"
              name="nomefantasia"
              value={form.nomefantasia}
              onChange={handleChange}
              placeholder="Ex.: Acréscimo"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="label">CNPJ</label>
            <input
              className="input"
              type="text"
              name="cnpj"
              value={form.cnpj}
              onChange={handleChange}
              placeholder="Ex.: 12.345.678.0001-90"
            />
          </div>

          <div className="form-field">
            <label className="label">E-mail corporativo</label>
            <input
              className="input"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Ex.: contrato@cliente.com.br"
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label className="label">Telefone</label>
            <input
              className="input"
              type="text"
              name="telefone"
              value={form.telefone}
              onChange={handleChange}
              placeholder="Ex.: (21) 98888-7777"
            />
          </div>

          <div className="form-field">
            <label className="label">Tipo</label>
            <select
              className="select"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Selecione</option>
              {category.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {emEdicao ? "Atualizar" : "Adicionar"}
          </button>
          <button type="button" onClick={limparForm} className="btn btn-ghost">
            Limpar
          </button>
        </div>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th className="th">Razão Social</th>
            <th className="th">Nome Fantasia</th>
            <th className="th">CNPJ</th>
            <th className="th">E-mail</th>
            <th className="th">Telefone</th>
            <th className="th">Categoria</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 ? (
            <tr>
              <td className="td" colSpan={7}>
                — Nenhum cliente cadastrado —
              </td>
            </tr>
          ) : (
            lista.map((f) => (
              <tr key={f.id}>
                <td className="td">{f.razaosocial}</td>
                <td className="td">{f.nomefantasia}</td>
                <td className="td">{f.cnpj}</td>
                <td className="td">{f.email}</td>
                <td className="td">{f.telefone}</td>
                <td className="td">{f.category}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(f)}>
                      Editar
                    </button>
                    <button className="btn btn-small" onClick={() => removerFornecedor(f.id)}>
                      Remover
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
