import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState({ name: "Champs", email: "" });

  function handleLogin(e) {
    e.preventDefault();
    setPage("dashboard");
  }

  function handleLogout() {
    setPage("login");
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logoGold">AUTO</span>ZAP{" "}
          <span className="pro">PRO</span>
        </div>

        <nav className="nav">
          {page === "dashboard" && (
            <>
              <button className="navBtn" onClick={() => setPage("dashboard")}>
                Dashboard
              </button>
              <button className="navBtn" onClick={() => setPage("leads")}>
                Leads
              </button>
              <button className="navBtn" onClick={() => setPage("automations")}>
                Automações
              </button>
              <button className="navBtn" onClick={() => setPage("premium")}>
                Premium
              </button>
              <button className="logoutBtn" onClick={handleLogout}>
                Sair
              </button>
            </>
          )}
        </nav>
      </header>

      <main className="main">
        {page === "login" && (
          <div className="card">
            <h1 className="title">Bem-vindo ao AutoZap Pro</h1>
            <p className="subtitle">
              Automatize seu WhatsApp e transforme mensagens em dinheiro.
            </p>

            <form className="form" onSubmit={handleLogin}>
              <label className="label">Nome</label>
              <input
                className="input"
                placeholder="Digite seu nome"
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
              />

              <label className="label">Email</label>
              <input
                className="input"
                placeholder="Digite seu email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
              />

              <button className="btnGold" type="submit">
                Entrar no Painel
              </button>
            </form>

            <div className="divider"></div>

            <p className="miniText">
              Versão Demo • Design Premium Preto & Dourado
            </p>
          </div>
        )}

        {page === "dashboard" && (
          <div>
            <h1 className="pageTitle">Dashboard</h1>
            <p className="pageSubtitle">
              Olá, <span className="goldText">{user.name}</span>. Aqui está seu
              painel premium.
            </p>

            <div className="grid">
              <div className="statCard">
                <h2 className="statTitle">Mensagens Enviadas</h2>
                <p className="statNumber">1.284</p>
                <p className="statInfo">Últimos 7 dias</p>
              </div>

              <div className="statCard">
                <h2 className="statTitle">Leads Capturados</h2>
                <p className="statNumber">342</p>
                <p className="statInfo">Leads quentes</p>
              </div>

              <div className="statCard">
                <h2 className="statTitle">Conversões</h2>
                <p className="statNumber">79</p>
                <p className="statInfo">Clientes fechados</p>
              </div>

              <div className="statCard">
                <h2 className="statTitle">Renda Estimada</h2>
                <p className="statNumber">R$ 4.890</p>
                <p className="statInfo">Neste mês</p>
              </div>
            </div>

            <div className="card wideCard">
              <h2 className="sectionTitle">Modo Bilionário Ativado</h2>
              <p className="sectionText">
                O AutoZap Pro é um sistema que cria alavancagem: você constrói
                automações uma vez e lucra repetidamente.
              </p>

              <button
                className="btnGold"
                onClick={() => setPage("automations")}
              >
                Criar Automação Agora
              </button>
            </div>
          </div>
        )}

        {page === "leads" && (
          <div>
            <h1 className="pageTitle">Leads</h1>
            <p className="pageSubtitle">
              Lista de contatos capturados automaticamente.
            </p>

            <div className="card wideCard">
              <table className="table">
                <thead>
                  <tr>
                    <th>Nome</th>
                    <th>WhatsApp</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>Lucas Ferreira</td>
                    <td>(11) 99999-1111</td>
                    <td className="statusHot">Quente</td>
                  </tr>
                  <tr>
                    <td>Amanda Souza</td>
                    <td>(21) 98888-2222</td>
                    <td className="statusWarm">Morno</td>
                  </tr>
                  <tr>
                    <td>Rafael Lima</td>
                    <td>(41) 97777-3333</td>
                    <td className="statusCold">Frio</td>
                  </tr>
                </tbody>
              </table>

              <p className="miniText">
                (Demo) Em versão real, isso conecta com banco de dados.
              </p>
            </div>
          </div>
        )}

        {page === "automations" && (
          <div>
            <h1 className="pageTitle">Automações</h1>
            <p className="pageSubtitle">
              Configure respostas automáticas e funis de venda.
            </p>

            <div className="grid">
              <div className="card automationCard">
                <h2 className="sectionTitle">Resposta Instantânea</h2>
                <p className="sectionText">
                  Assim que o cliente mandar mensagem, ele recebe uma resposta
                  automática profissional.
                </p>
                <button className="btnGold">Ativar</button>
              </div>

              <div className="card automationCard">
                <h2 className="sectionTitle">Funil de Venda</h2>
                <p className="sectionText">
                  Sequência de mensagens programadas para converter leads em
                  clientes.
                </p>
                <button className="btnGold">Configurar</button>
              </div>

              <div className="card automationCard">
                <h2 className="sectionTitle">Mensagem de Cobrança</h2>
                <p className="sectionText">
                  Envie mensagens automáticas para cobrança e lembretes de
                  pagamento.
                </p>
                <button className="btnGold">Criar</button>
              </div>
            </div>
          </div>
        )}

        {page === "premium" && (
          <div>
            <h1 className="pageTitle">Plano Premium</h1>
            <p className="pageSubtitle">
              Desbloqueie automações ilimitadas e escale seus lucros.
            </p>

            <div className="pricingGrid">
              <div className="pricingCard">
                <h2 className="pricingTitle">Básico</h2>
                <p className="pricingPrice">R$ 0</p>
                <ul className="pricingList">
                  <li>✔ Painel</li>
                  <li>✔ Leads Demo</li>
                  <li>✖ Automações reais</li>
                  <li>✖ Integração WhatsApp</li>
                </ul>
                <button className="btnGray">Ativo</button>
              </div>

              <div className="pricingCard premium">
                <h2 className="pricingTitle goldText">Premium PRO</h2>
                <p className="pricingPrice goldText">R$ 39/mês</p>
                <ul className="pricingList">
                  <li>✔ Leads ilimitados</li>
                  <li>✔ Funis automáticos</li>
                  <li>✔ Integração WhatsApp</li>
                  <li>✔ Dashboard completo</li>
                  <li>✔ Suporte VIP</li>
                </ul>
                <button className="btnGold">Assinar Agora</button>
              </div>
            </div>

            <div className="card wideCard">
              <h2 className="sectionTitle">Quer vender esse App?</h2>
              <p className="sectionText">
                Você pode revender esse serviço como SaaS e lucrar recorrência
                mensal.
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>AutoZap Pro © {new Date().getFullYear()} • Design By Kiureh</p>
      </footer>
    </div>
  );
}
