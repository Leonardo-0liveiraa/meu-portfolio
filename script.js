// Testando no console se o arquivo JS carregou certinho
console.log("Script do portfólio carregado!");

// ==================== 1. ARRAYS DE OBJETOS ====================
// Criei um array de objetos com minhas habilidades para não precisar repetir HTML na mão
const listaHabilidades = [
  {
    titulo: "HTML5 Semântico",
    descricao: "Criação de páginas bem estruturadas com tags semânticas, formulários e links organizados."
  },
  {
    titulo: "CSS3 & Responsividade",
    descricao: "Estilização com Flexbox, Grid e Media Queries para o site funcionar bem no celular e no PC."
  },
  {
    titulo: "Bootstrap",
    descricao: "Uso do framework Bootstrap para montar layouts responsivos mais rápido com sistema de colunas."
  },
  {
    titulo: "JavaScript & DOM",
    descricao: "Lógica de programação com variáveis, if/else, switch, arrays, objetos e eventos de clique."
  }
];

// Array de objetos com os projetos que fiz nas aulas para mostrar nos cards
const listaProjetos = [
  {
    titulo: "Site Temático — Cultura & Região",
    descricao: "Site desenvolvido com pastas separadas (HTML, CSS e imagens) apresentando conteúdos culturais.",
    categoria: "web",
    tecnologias: ["HTML5", "CSS3", "Pastas Separadas"],
    destaque: "Atividade Prática Web"
  },
  {
    titulo: "Página Responsiva com Bootstrap",
    descricao: "Projeto usando Bootstrap com sistema de grades (grid) e componentes prontos adaptados para celular.",
    categoria: "bootstrap",
    tecnologias: ["HTML5", "Bootstrap", "CSS3"],
    destaque: "Projeto Bootstrap"
  },
  {
    titulo: "Mini-Sistemas e Calculadoras JS",
    descricao: "Exercícios interativos com formulários: cálculo de IMC, média de notas, tabuada e cadastro em array.",
    categoria: "javascript",
    tecnologias: ["JavaScript", "DOM", "Arrays e Objetos"],
    destaque: "Atividades 01 a 04 de JS"
  }
];


// ==================== 2. MENU MOBILE ====================
// Pegando o botão e o menu pelo ID lá do HTML
const btnMenu = document.getElementById("btn-menu");
const menuNav = document.getElementById("menu-nav");
const linksMenu = document.querySelectorAll(".nav-link");

// Quando clicar no botão hambúrguer, abre ou fecha o menu no celular
btnMenu.addEventListener("click", function () {
  menuNav.classList.toggle("aberto");
});

// Fecha o menu automaticamente quando a pessoa clicar em algum link
for (let i = 0; i < linksMenu.length; i++) {
  linksMenu[i].addEventListener("click", function () {
    menuNav.classList.remove("aberto");
  });
}


// ==================== 3. MOSTRAR HABILIDADES NA TELA ====================
function renderizarHabilidades() {
  const containerHabilidades = document.getElementById("lista-habilidades");
  let htmlGerado = "";

  // Laço for passando por cada item do array listaHabilidades
  for (let i = 0; i < listaHabilidades.length; i++) {
    const item = listaHabilidades[i];

    // Vai somando o HTML de cada card dentro da variável htmlGerado
    htmlGerado += `
      <div class="card-habilidade">
        <h3>${item.titulo}</h3>
        <p>${item.descricao}</p>
      </div>
    `;
  }

  // Joga tudo dentro da div #lista-habilidades do HTML
  containerHabilidades.innerHTML = htmlGerado;
}


// ==================== 4. MOSTRAR E FILTRAR PROJETOS ====================
// Função que recebe a categoria escolhida nos botões e filtra os cards
function renderizarProjetos(categoriaFiltro) {
  const containerProjetos = document.getElementById("lista-projetos");
  let htmlProjetos = "";

  for (let i = 0; i < listaProjetos.length; i++) {
    const projeto = listaProjetos[i];

    // Se o filtro for "todos" ou bater com a categoria do projeto, monta o card
    if (categoriaFiltro === "todos" || projeto.categoria === categoriaFiltro) {
      
      // Outro laço for para montar as etiquetinhas de tecnologias de cada projeto
      let tagsHtml = "";
      for (let j = 0; j < projeto.tecnologias.length; j++) {
        tagsHtml += `<span class="tag-tech">${projeto.tecnologias[j]}</span>`;
      }

      htmlProjetos += `
        <article class="card-projeto">
          <div>
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
          </div>
          <div>
            <div class="tags-projeto">${tagsHtml}</div>
            <small style="color: var(--cor-destaque); font-weight: bold;">${projeto.destaque}</small>
          </div>
        </article>
      `;
    }
  }

  containerProjetos.innerHTML = htmlProjetos;
}

// Pegando todos os botões de filtro para detectar o clique
const botoesFiltro = document.querySelectorAll(".btn-filtro");

for (let i = 0; i < botoesFiltro.length; i++) {
  botoesFiltro[i].addEventListener("click", function () {
    // Tira a cor azul (classe ativo) de todos os botões primeiro
    for (let j = 0; j < botoesFiltro.length; j++) {
      botoesFiltro[j].classList.remove("ativo");
    }

    // Coloca a classe ativo só no botão que foi clicado
    this.classList.add("ativo");

    // Pega o valor do atributo data-categoria do botão e chama a função
    const categoriaSelecionada = this.getAttribute("data-categoria");
    renderizarProjetos(categoriaSelecionada);
  });
}


// ==================== 5. SIMULADOR DE ORÇAMENTO (LAB JS) ====================
const btnCalcular = document.getElementById("btn-calcular");

// Função com parâmetros e return para calcular o preço do site
function calcularOrcamento(tipo, quantidadePaginas) {
  let valorPorPagina = 0;

  // Usei switch case igual nas aulas para definir o valor de cada tipo de site
  switch (tipo) {
    case "landing":
      valorPorPagina = 150;
      break;
    case "institucional":
      valorPorPagina = 250;
      break;
    case "sistema":
      valorPorPagina = 400;
      break;
    default:
      valorPorPagina = 200;
  }

  let total = valorPorPagina * quantidadePaginas;

  // Se tiver 5 páginas ou mais, dou 10% de desconto no valor final
  if (quantidadePaginas >= 5) {
    total = total * 0.90;
  }

  return total;
}

btnCalcular.addEventListener("click", function () {
  const tipoEscolhido = document.getElementById("tipo-projeto").value;
  // Converte o valor do input para número usando Number()
  const qtdPaginas = Number(document.getElementById("qtd-paginas").value);
  const caixaResultado = document.getElementById("resultado-lab");

  // Verifica se o número digitado é válido
  if (qtdPaginas < 1 || qtdPaginas > 20 || isNaN(qtdPaginas)) {
    caixaResultado.innerHTML = `<span style="color: var(--cor-erro);">Digite uma quantidade válida entre 1 e 20 páginas.</span>`;
    return;
  }

  const valorFinal = calcularOrcamento(tipoEscolhido, qtdPaginas);
  // Formata o número com 2 casas decimais e troca ponto por vírgula
  const valorFormatado = valorFinal.toFixed(2).replace(".", ",");

  let avisoDesconto = "";
  if (qtdPaginas >= 5) {
    avisoDesconto = " (desconto de 10% aplicado!)";
  }

  caixaResultado.innerHTML = `
    Valor estimado para <strong>${qtdPaginas} página(s)</strong>: 
    <strong style="color: var(--cor-destaque);">R$ ${valorFormatado}</strong>${avisoDesconto}
  `;
});


// ==================== 6. VALIDAÇÃO DO FORMULÁRIO DE CONTATO ====================
const formContato = document.getElementById("form-contato");

formContato.addEventListener("submit", function (evento) {
  // Evita que a página recarregue quando clica em Enviar
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();
  const feedback = document.getElementById("feedback-contato");

  feedback.classList.remove("sucesso", "erro");

  // Confere se algum campo ficou vazio ou se o e-mail não tem @
  if (nome === "" || email === "" || mensagem === "") {
    feedback.textContent = "Preencha todos os campos antes de enviar!";
    feedback.classList.add("erro");
  } else if (!email.includes("@")) {
    feedback.textContent = "Digite um e-mail válido com @.";
    feedback.classList.add("erro");
  } else {
    feedback.textContent = `Valeu pelo contato, ${nome}! Mensagem enviada com sucesso.`;
    feedback.classList.add("sucesso");
    formContato.reset(); // Limpa os campos do formulário
  }
});


// ==================== 7. INICIANDO AS FUNÇÕES ====================
// Chama as funções assim que a página abre para já mostrar os cards na tela
renderizarHabilidades();
renderizarProjetos("todos");

// Coloca o ano atual automaticamente no rodapé
const spanAno = document.getElementById("ano-atual");
spanAno.textContent = new Date().getFullYear();