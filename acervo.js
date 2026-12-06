const fotos = [
  {
    id: "equipe-banner", titulo: "A equipe junto ao banner", categoria: "Equipe", posicao: "50% 62%",
    alt: "Parte da equipe posa ao lado do banner Ciência que Circula na sala da exposição",
  },
  {
    id: "laboratorio-escola", titulo: "O laboratório na escola", categoria: "Visitação", posicao: "50% 55%",
    alt: "Integrantes orientam alunos que exploram o ambiente virtual em um notebook",
  },
  {
    id: "conversa-estudantes", titulo: "Conversa com os estudantes", categoria: "Visitação", posicao: "50% 66%",
    alt: "Professor Delton de jaleco mostra a exposição a estudantes em volta da mesa",
  },
  {
    id: "microscopio", titulo: "Amostra ao microscópio", categoria: "Acervo", posicao: "50% 47%",
    alt: "Campo de visão circular do microscópio com estruturas ampliadas e uma agulha indicadora",
  },
  {
    id: "equipe-montagem", titulo: "Equipe de montagem", categoria: "Montagem", posicao: "50% 49%",
    alt: "Cinco integrantes posam atrás da mesa com os materiais usados na montagem",
  },
  {
    id: "registro-banner", titulo: "Bastidores do banner", categoria: "Montagem", posicao: "57% 45%",
    alt: "Pessoa de costas fotografa o banner instalado junto à mesa da exposição",
  },
  {
    id: "banner", titulo: "Banner da fitotipia", categoria: "Montagem", posicao: "50% 61%",
    alt: "Banner impresso Ciência que Circula com etapas da fitotipia, QR code e imagens do laboratório virtual",
  },
  {
    id: "equipe-e-delton", titulo: "Integrantes com o professor Delton", categoria: "Equipe", posicao: "50% 46%",
    alt: "Parte da equipe posa com o professor Delton e uma peça da exposição",
  },
  {
    id: "arqueopterix", titulo: "Archaeopteryx na exposição", categoria: "Acervo", posicao: "50% 46%",
    alt: "Peça em relevo identificada pela ficha da exposição como Archaeopteryx lithographica",
  },
  {
    id: "familias", titulo: "Demonstração para visitantes", categoria: "Visitação", posicao: "50% 59%",
    alt: "Visitantes e integrantes acompanham a demonstração em um notebook na mesa verde",
  },
  {
    id: "cranio", titulo: "Detalhe do crânio de dentes-de-sabre", categoria: "Acervo", posicao: "50% 29%",
    alt: "Detalhe da peça de exposição com crânio e dentes longos sobre uma mesa escura",
  },
  {
    id: "equipe-na-mostra", titulo: "Registro da equipe na mostra", categoria: "Equipe", posicao: "50% 44%",
    alt: "Integrantes do projeto tiram uma foto na sala da exposição",
  },
  {
    id: "demonstracao", titulo: "Peças apresentadas aos alunos", categoria: "Visitação", posicao: "50% 43%",
    alt: "Professor Delton apresenta uma peça a estudantes junto à mesa do projeto",
  },
  {
    id: "mesa-acervo", titulo: "Mesa do acervo", categoria: "Acervo", posicao: "50% 35%",
    alt: "Mesa com crânios, amostras de rochas, lupas, insetos, folhas e outros materiais da exposição",
  },
  {
    id: "visita-notebook", titulo: "Exploração orientada no notebook", categoria: "Visitação", posicao: "50% 53%",
    alt: "Uma integrante aponta para o notebook enquanto uma visitante e outro integrante observam",
  },
  {
    id: "caixa-acervo", titulo: "Peças em caixa de madeira", categoria: "Acervo", posicao: "50% 64%",
    alt: "Caixa de madeira com pequenas peças de crânio e um acessório circular para observação",
  },
  {
    id: "observacao-peca", titulo: "Equipe e peças da mostra", categoria: "Equipe", posicao: "50% 43%",
    alt: "Uma integrante do grupo segura a peça de crânio de dentes-de-sabre perto da mesa da mostra",
  },
  {
    id: "mesa-paleontologia", titulo: "Paleontologia e materiais didáticos", categoria: "Acervo", posicao: "50% 52%",
    alt: "Crânio de dentes-de-sabre ao lado de luminárias e fichas explicativas",
  },
];

const fotosPorId = new Map(fotos.map((foto) => [foto.id, foto]));
const grade = document.querySelector("#fotos");
const modelo = document.querySelector("#modelo-foto");
const filtros = [...document.querySelectorAll("[data-filtro]")];
const statusGaleria = document.querySelector("#galeria-status");
const cartões = new Map();

for (const foto of fotos) {
  const card = modelo.content.firstElementChild.cloneNode(true);
  const link = card.querySelector("a");
  const imagem = card.querySelector("img");

  link.href = `media/fotos/${foto.id}.webp`;
  link.dataset.foto = foto.id;
  link.setAttribute("aria-label", `Ampliar: ${foto.titulo}`);
  imagem.src = `media/miniaturas/${foto.id}.webp`;
  imagem.alt = foto.alt;
  imagem.style.objectPosition = foto.posicao;
  card.querySelector(".foto-titulo").textContent = foto.titulo;
  card.querySelector(".foto-categoria").textContent = foto.categoria;

  cartões.set(foto.id, card);
  grade.append(card);
}

let fotosVisiveis = fotos;

function filtrar(categoria) {
  fotosVisiveis = categoria === "todas" ? fotos : fotos.filter((foto) => foto.categoria === categoria);
  const idsVisiveis = new Set(fotosVisiveis.map((foto) => foto.id));

  for (const [id, card] of cartões) card.hidden = !idsVisiveis.has(id);
  for (const botao of filtros) botao.setAttribute("aria-pressed", String(botao.dataset.filtro === categoria));

  statusGaleria.textContent = `${fotosVisiveis.length} fotos na galeria.`;
}

for (const botao of filtros) {
  botao.addEventListener("click", () => filtrar(botao.dataset.filtro));
}
filtrar("todas");

const visualizador = document.querySelector("#visualizador");
const imagemAmpliada = document.querySelector("#foto-ampliada");
const legenda = document.querySelector("#legenda-ampliada");
const anterior = document.querySelector("[data-foto-anterior]");
const seguinte = document.querySelector("[data-foto-seguinte]");
let seqFotos = fotos;
let indice = 0;

function mostrarFoto(foto) {
  imagemAmpliada.src = `media/fotos/${foto.id}.webp`;
  imagemAmpliada.alt = foto.alt;
  legenda.textContent = foto.titulo;
}

function navegar(direcao) {
  indice = (indice + direcao + seqFotos.length) % seqFotos.length;
  mostrarFoto(seqFotos[indice]);
}

anterior.addEventListener("click", () => navegar(-1));
seguinte.addEventListener("click", () => navegar(1));

document.addEventListener("click", (evento) => {
  const link = evento.target.closest("a[data-foto]");
  if (!link || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;

  const foto = fotosPorId.get(link.dataset.foto);
  if (!foto || typeof visualizador.showModal !== "function") return;

  evento.preventDefault();
  seqFotos = grade.contains(link) ? fotosVisiveis : fotos;
  indice = seqFotos.indexOf(foto);
  mostrarFoto(foto);
  visualizador.showModal();
});

visualizador.addEventListener("click", (evento) => {
  if (evento.target === visualizador) visualizador.close();
});

visualizador.addEventListener("keydown", (evento) => {
  if (evento.key === "ArrowLeft") navegar(-1);
  if (evento.key === "ArrowRight") navegar(1);
});
