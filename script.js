// Menu responsivo
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const aberto = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", aberto);
  menuToggle.textContent = aberto ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Dados de preço e data dos destinos (valores ilustrativos do projeto)
const viagens = {
  "Praia Grande - SP": { preco: 250, data: "12/12/2026" },
  "Ubatuba - SP": { preco: 350, data: "19/12/2026" },
  "Guarujá - SP": { preco: 300, data: "09/01/2027" }
};

const destino = document.getElementById("destino");
const pessoas = document.getElementById("pessoas");
const dataViagem = document.getElementById("dataViagem");
const valorTotal = document.getElementById("valorTotal");

function atualizarEstimativa() {
  const viagem = viagens[destino.value];
  const quantidade = Number(pessoas.value) || 0;

  if (!viagem || quantidade < 1) {
    valorTotal.textContent = "R$ 0,00";
    dataViagem.value = "";
    return;
  }

  dataViagem.value = viagem.data;
  valorTotal.textContent = (viagem.preco * quantidade).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

destino.addEventListener("change", atualizarEstimativa);
pessoas.addEventListener("input", atualizarEstimativa);

// Selecionar um destino diretamente no cartão
document.querySelectorAll(".choose-trip").forEach((botao) => {
  botao.addEventListener("click", () => {
    destino.value = botao.dataset.destino;
    atualizarEstimativa();
    document.getElementById("inscricao").scrollIntoView({ behavior: "smooth" });
  });
});

// Inscrição de viagem: demonstração local, sem envio para servidor
document.getElementById("formViagem").addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const quantidade = Number(pessoas.value);
  const viagem = viagens[destino.value];

  if (!viagem || quantidade < 1 || quantidade > 20) {
    document.getElementById("mensagem").textContent = "Confira o destino e a quantidade de pessoas (de 1 a 20).";
    return;
  }

  const total = viagem.preco * quantidade;
  document.getElementById("mensagem").textContent =
    `Inscrição demonstrativa registrada para ${nome}! Destino: ${destino.value}. Total estimado: ${total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}.`;

  event.target.reset();
  atualizarEstimativa();
});

// Cadastro e login demonstrativos no navegador
// Não armazene senhas reais: este exemplo não substitui autenticação segura.
const CHAVE_USUARIOS = "beachTripUsuarios";

function obterUsuarios() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_USUARIOS)) || [];
  } catch {
    return [];
  }
}

document.getElementById("formCadastro").addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("cadNome").value.trim();
  const email = document.getElementById("cadEmail").value.trim().toLowerCase();
  const senha = document.getElementById("cadSenha").value;
  const mensagem = document.getElementById("cadMensagem");
  const usuarios = obterUsuarios();

  if (senha.length < 6) {
    mensagem.textContent = "A senha precisa ter pelo menos 6 caracteres.";
    return;
  }

  if (usuarios.some((usuario) => usuario.email === email)) {
    mensagem.textContent = "Este e-mail já possui um cadastro neste navegador.";
    return;
  }

  usuarios.push({ nome, email, senha });
  localStorage.setItem(CHAVE_USUARIOS, JSON.stringify(usuarios));
  mensagem.textContent = "Cadastro demonstrativo criado! Agora você pode entrar.";
  event.target.reset();
});

document.getElementById("formLogin").addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const senha = document.getElementById("loginSenha").value;
  const mensagem = document.getElementById("loginMensagem");
  const usuario = obterUsuarios().find((item) => item.email === email && item.senha === senha);

  mensagem.textContent = usuario
    ? `Olá, ${usuario.nome}! Você entrou na demonstração da Beach Trip.`
    : "E-mail ou senha não encontrados. Confira os dados ou faça seu cadastro.";

  if (usuario) event.target.reset();
});

// Inicializa os valores da estimativa
atualizarEstimativa();
