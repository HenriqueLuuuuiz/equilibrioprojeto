/* =========================================================
   Equilíbrio - Site de Autocuidado
   Projeto Final - Desenvolvimento de Interfaces 2/2026
   JavaScript puro (sem bibliotecas)
   ========================================================= */

const html = document.documentElement;

/* ---------- Utilitários de armazenamento (com proteção contra erros) ---------- */
function salvar(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* ignora */ }
}
function carregar(chave, padrao) {
  try {
    const v = localStorage.getItem(chave);
    return v === null ? padrao : JSON.parse(v);
  } catch (e) { return padrao; }
}

/* =========================================================
   1. MODO CLARO / ESCURO
   ========================================================= */
const btnTema = document.getElementById("btn-tema");
const rotuloTema = document.getElementById("tema-rotulo");

function aplicarTema(tema) {
  html.setAttribute("data-theme", tema);
  const escuro = tema === "dark";
  btnTema.setAttribute("aria-pressed", String(escuro));
  rotuloTema.textContent = escuro ? "Modo claro" : "Modo escuro";
  salvar("tema", tema);
}

// Tema inicial: preferência salva ou preferência do sistema
const temaSalvo = carregar("tema", null);
const sistemaEscuro = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
aplicarTema(temaSalvo || (sistemaEscuro ? "dark" : "light"));

btnTema.addEventListener("click", () => {
  aplicarTema(html.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

/* =========================================================
   2. MENU MOBILE
   ========================================================= */
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

btnMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", String(aberto));
});
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    btnMenu.setAttribute("aria-expanded", "false");
  });
});

/* =========================================================
   3. PAINEL DE ACESSIBILIDADE
   ========================================================= */
const painel = document.getElementById("painel-acess");
const btnAcess = document.getElementById("btn-acess");
const btnFecharAcess = document.getElementById("fechar-acess");
const fonteValor = document.getElementById("fonte-valor");

// Configurações padrão
const padraoAcess = {
  fonte: 100,
  contraste: false, cinza: false, links: false, imagens: false,
  cursor: false, guia: false, dislexia: false, espaco: false, animacoes: false,
};
let acess = Object.assign({}, padraoAcess, carregar("acess", {}));

// Relaciona cada opção com a classe aplicada na tag <html>
const classes = {
  contraste: "alto-contraste", cinza: "cinza", links: "links-destacados",
  imagens: "sem-imagens", cursor: "cursor-grande", dislexia: "fonte-dislexia",
  espaco: "espacamento", animacoes: "sem-animacoes",
};

const guiaLeitura = document.getElementById("guia-leitura");

function aplicarAcessibilidade() {
  // Tamanho da fonte (em porcentagem do tamanho base do navegador)
  html.style.setProperty("--zoom", acess.fonte + "%");
  fonteValor.textContent = acess.fonte + "%";

  // Liga ou desliga cada classe
  for (const opcao in classes) {
    html.classList.toggle(classes[opcao], acess[opcao]);
  }
  // Atualiza o estado visual (aria-pressed) dos botões
  document.querySelectorAll("[data-toggle]").forEach((botao) => {
    botao.setAttribute("aria-pressed", String(!!acess[botao.dataset.toggle]));
  });
  // Guia de leitura
  guiaLeitura.hidden = !acess.guia;
  salvar("acess", acess);
}

function abrirPainel(abrir) {
  painel.hidden = !abrir;
  btnAcess.setAttribute("aria-expanded", String(abrir));
  if (abrir) { btnFecharAcess.focus(); } else { btnAcess.focus(); }
}

btnAcess.addEventListener("click", () => abrirPainel(painel.hidden));
btnFecharAcess.addEventListener("click", () => abrirPainel(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !painel.hidden) abrirPainel(false);
});

document.querySelectorAll("[data-toggle]").forEach((botao) => {
  botao.addEventListener("click", () => {
    const opcao = botao.dataset.toggle;
    acess[opcao] = !acess[opcao];
    aplicarAcessibilidade();
  });
});

document.querySelectorAll("[data-acao]").forEach((botao) => {
  botao.addEventListener("click", () => {
    const acao = botao.dataset.acao;
    if (acao === "fonte-mais" && acess.fonte < 150) acess.fonte += 10;
    if (acao === "fonte-menos" && acess.fonte > 80) acess.fonte -= 10;
    if (acao === "fonte-reset") acess.fonte = 100;
    aplicarAcessibilidade();
  });
});

document.getElementById("btn-resetar-acess").addEventListener("click", () => {
  pararLeitura();
  acess = Object.assign({}, padraoAcess);
  aplicarAcessibilidade();
});

// Guia de leitura acompanha o mouse
document.addEventListener("mousemove", (e) => {
  if (acess.guia) guiaLeitura.style.top = e.clientY - 22 + "px";
});

/* ---------- Leitura em voz alta (Web Speech API) ---------- */
function pararLeitura() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}
document.getElementById("btn-ler").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    alert("Seu navegador não suporta leitura em voz alta.");
    return;
  }
  pararLeitura();
  const texto = document.getElementById("conteudo").innerText;
  const fala = new SpeechSynthesisUtterance(texto);
  fala.lang = "pt-BR";
  fala.rate = 1;
  window.speechSynthesis.speak(fala);
});
document.getElementById("btn-parar").addEventListener("click", pararLeitura);

aplicarAcessibilidade();

/* =========================================================
   4. ABAS (MULHERES / HOMENS) + PESQUISA
   ========================================================= */
const abas = Array.from(document.querySelectorAll('[role="tab"]'));
const campoBusca = document.getElementById("busca");
const statusBusca = document.getElementById("busca-status");

function selecionarAba(aba) {
  abas.forEach((a) => {
    const ativa = a === aba;
    a.setAttribute("aria-selected", String(ativa));
    a.tabIndex = ativa ? 0 : -1;
    document.getElementById(a.getAttribute("aria-controls")).hidden = !ativa;
  });
  filtrarCards();
}

abas.forEach((aba, i) => {
  aba.addEventListener("click", () => selecionarAba(aba));
  // Navegação por setas, Home e End (padrão WAI-ARIA)
  aba.addEventListener("keydown", (e) => {
    let novo = null;
    if (e.key === "ArrowRight") novo = abas[(i + 1) % abas.length];
    if (e.key === "ArrowLeft") novo = abas[(i - 1 + abas.length) % abas.length];
    if (e.key === "Home") novo = abas[0];
    if (e.key === "End") novo = abas[abas.length - 1];
    if (novo) { e.preventDefault(); selecionarAba(novo); novo.focus(); }
  });
});

// Remove acentos para a busca ignorar acentuação
function normalizar(txt) {
  return txt.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function filtrarCards() {
  const termo = normalizar(campoBusca.value.trim());
  const painelAtivo = document.querySelector(".tab-panel:not([hidden])");
  const cards = painelAtivo.querySelectorAll(".card");
  let visiveis = 0;

  cards.forEach((card) => {
    const conteudo = normalizar(card.textContent + " " + (card.dataset.busca || ""));
    const mostra = termo === "" || conteudo.includes(termo);
    card.classList.toggle("oculto", !mostra);
    if (mostra) visiveis++;
  });

  if (termo === "") {
    statusBusca.textContent = "";
  } else if (visiveis === 0) {
    statusBusca.textContent = "Nenhuma dica encontrada para \"" + campoBusca.value + "\". Tente outra palavra.";
  } else {
    statusBusca.textContent = visiveis + (visiveis === 1 ? " dica encontrada." : " dicas encontradas.");
  }
}

campoBusca.addEventListener("input", filtrarCards);
document.getElementById("limpar-busca").addEventListener("click", () => {
  campoBusca.value = "";
  filtrarCards();
  campoBusca.focus();
});

/* =========================================================
   5. CALCULADORAS E MONTADOR DE TREINO
   ========================================================= */
function formatar(numero, casas) {
  return numero.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
}

// --- Água ---
document.getElementById("form-agua").addEventListener("submit", (e) => {
  e.preventDefault();
  const peso = parseFloat(document.getElementById("peso-agua").value);
  const erro = document.getElementById("erro-agua");
  const res = document.getElementById("res-agua");

  if (isNaN(peso) || peso < 20 || peso > 300) {
    erro.textContent = "Informe um peso entre 20 e 300 kg.";
    res.textContent = "";
    return;
  }
  erro.textContent = "";
  const litros = (peso * 35) / 1000;
  const copos = Math.round((litros * 1000) / 200);
  res.textContent = "Estimativa: cerca de " + formatar(litros, 1) + " litros por dia (aproximadamente " + copos + " copos de 200 ml).";
});

// --- IMC ---
function classificarIMC(imc) {
  if (imc < 18.5) return "abaixo do peso";
  if (imc < 25) return "peso adequado";
  if (imc < 30) return "sobrepeso";
  if (imc < 35) return "obesidade grau I";
  if (imc < 40) return "obesidade grau II";
  return "obesidade grau III";
}
document.getElementById("form-imc").addEventListener("submit", (e) => {
  e.preventDefault();
  const peso = parseFloat(document.getElementById("peso-imc").value);
  const alturaCm = parseFloat(document.getElementById("altura-imc").value);
  const erro = document.getElementById("erro-imc");
  const res = document.getElementById("res-imc");

  if (isNaN(peso) || isNaN(alturaCm) || peso < 20 || peso > 300 || alturaCm < 100 || alturaCm > 250) {
    erro.textContent = "Informe peso entre 20 e 300 kg e altura entre 100 e 250 cm.";
    res.textContent = "";
    return;
  }
  erro.textContent = "";
  const alturaM = alturaCm / 100;
  const imc = peso / (alturaM * alturaM);
  res.textContent = "Seu IMC é " + formatar(imc, 1) + " (" + classificarIMC(imc) + "). Lembre-se: é só uma referência geral.";
});

// --- Montador de treino ---
const treinos = {
  2: ["Dia 1: corpo todo A (agachamento, supino, remada, prancha)", "Dia 2: corpo todo B (leg press, desenvolvimento, puxada, abdominal)"],
  3: ["Dia 1: corpo todo A", "Dia 2: corpo todo B", "Dia 3: corpo todo C com 20 min de cardio leve"],
  4: ["Dia 1: pernas e glúteos", "Dia 2: peito, ombros e tríceps", "Dia 3: costas, bíceps e abdômen", "Dia 4: corpo todo leve e cardio"],
  5: ["Dia 1: pernas", "Dia 2: peito e tríceps", "Dia 3: costas e bíceps", "Dia 4: ombros e abdômen", "Dia 5: cardio e alongamento"],
};
document.getElementById("form-treino").addEventListener("submit", (e) => {
  e.preventDefault();
  const dias = document.getElementById("dias-treino").value;
  const lista = document.getElementById("res-treino");
  lista.innerHTML = "";
  treinos[dias].forEach((texto) => {
    const partes = texto.split(": ");
    const div = document.createElement("div");
    div.className = "treino-dia";
    const titulo = document.createElement("strong");
    titulo.textContent = partes[0];
    div.appendChild(titulo);
    div.appendChild(document.createTextNode(partes[1]));
    lista.appendChild(div);
  });
});
document.getElementById("form-treino").dispatchEvent(new Event("submit", { cancelable: true }));

/* =========================================================
   6. CARROSSEL
   ========================================================= */
const track = document.getElementById("carrossel-track");
const slides = Array.from(track.children);
const dotsBox = document.getElementById("car-dots");
const btnPause = document.getElementById("car-pause");
const viewport = document.getElementById("carrossel-viewport");
let atual = 0;
let timer = null;
let pausado = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Cria os pontos de navegação
slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", "Ir para o slide " + (i + 1));
  dot.addEventListener("click", () => irPara(i));
  dotsBox.appendChild(dot);
});
const dots = Array.from(dotsBox.children);

function irPara(indice) {
  atual = (indice + slides.length) % slides.length;
  track.style.transform = "translateX(-" + atual * 100 + "%)";
  dots.forEach((d, i) => d.setAttribute("aria-current", String(i === atual)));
  slides.forEach((s, i) => s.setAttribute("aria-hidden", String(i !== atual)));
}

function iniciarAuto() {
  pararAuto();
  if (!pausado) timer = setInterval(() => irPara(atual + 1), 6000);
}
function pararAuto() { clearInterval(timer); }

function atualizarBotaoPausa() {
  btnPause.textContent = pausado ? "Reproduzir" : "Pausar";
  btnPause.setAttribute("aria-pressed", String(pausado));
}

document.getElementById("car-prev").addEventListener("click", () => { irPara(atual - 1); iniciarAuto(); });
document.getElementById("car-next").addEventListener("click", () => { irPara(atual + 1); iniciarAuto(); });
btnPause.addEventListener("click", () => { pausado = !pausado; atualizarBotaoPausa(); iniciarAuto(); });

// Pausa quando o mouse ou o foco estão sobre o carrossel
viewport.addEventListener("mouseenter", pararAuto);
viewport.addEventListener("mouseleave", iniciarAuto);
document.querySelector(".carousel").addEventListener("focusin", pararAuto);
document.querySelector(".carousel").addEventListener("focusout", iniciarAuto);
document.querySelector(".carousel").addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") irPara(atual - 1);
  if (e.key === "ArrowRight") irPara(atual + 1);
});

irPara(0);
atualizarBotaoPausa();
iniciarAuto();

/* =========================================================
   7. PLANOS -> FORMULÁRIO DE CONTATO
   ========================================================= */
document.querySelectorAll("[data-plano]").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.getElementById("plano").value = botao.dataset.plano;
    document.getElementById("contato").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("nome").focus({ preventScroll: true }), 500);
    document.getElementById("form-status").textContent = "Plano " + botao.dataset.plano + " selecionado. Preencha seus dados para continuar.";
  });
});

/* =========================================================
   8. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
   ========================================================= */
const form = document.getElementById("form-contato");
const statusForm = document.getElementById("form-status");

function mostrarErro(campo, mensagem) {
  const erro = document.getElementById("erro-" + campo.id);
  erro.textContent = mensagem;
  campo.classList.toggle("invalido", mensagem !== "");
  campo.setAttribute("aria-invalid", String(mensagem !== ""));
}

function validarCampo(campo) {
  const valor = campo.value.trim();
  let msg = "";
  if (campo.id === "nome") {
    if (valor.length < 3) msg = "Digite seu nome completo (mínimo de 3 letras).";
  } else if (campo.id === "email") {
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!padraoEmail.test(valor)) msg = "Digite um e-mail válido, por exemplo nome@dominio.com.";
  } else if (campo.id === "plano") {
    if (valor === "") msg = "Escolha uma opção.";
  } else if (campo.id === "mensagem") {
    if (valor.length < 10) msg = "Escreva uma mensagem com pelo menos 10 caracteres.";
  } else if (campo.id === "aceite") {
    if (!campo.checked) msg = "É necessário concordar para enviar.";
  }
  mostrarErro(campo, msg);
  return msg === "";
}

const camposValidar = ["nome", "email", "plano", "mensagem", "aceite"].map((id) => document.getElementById(id));
camposValidar.forEach((campo) => {
  campo.addEventListener("blur", () => validarCampo(campo));
  campo.addEventListener("input", () => { if (campo.classList.contains("invalido")) validarCampo(campo); });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let tudoOk = true;
  let primeiroInvalido = null;
  camposValidar.forEach((campo) => {
    if (!validarCampo(campo)) {
      tudoOk = false;
      if (!primeiroInvalido) primeiroInvalido = campo;
    }
  });
  if (!tudoOk) {
    statusForm.textContent = "Corrija os campos destacados e tente novamente.";
    primeiroInvalido.focus();
    return;
  }
  // Como o projeto não tem servidor, apenas simulamos o envio
  const nome = document.getElementById("nome").value.trim().split(" ")[0];
  statusForm.textContent = "Obrigado, " + nome + "! Sua mensagem foi registrada (simulação do projeto acadêmico).";
  form.reset();
  camposValidar.forEach((c) => { c.classList.remove("invalido"); c.removeAttribute("aria-invalid"); });
});
