// Dados dos eventos da DeLux. Textos e informações extraídos de agenciadelux.com e do @agenciadelux.
// Cada item gera uma página dedicada em /eventos/<slug>.html e um card na home.

export const SYMPLA_MOENDO =
  "https://www.sympla.com.br/evento/mansao-moendo-na-ladeira-by-delux-carnaval-de-olinda-2027/3661057";

export const events = [
  {
    slug: "mansao-moendo-na-ladeira",
    name: "Mansão Moendo na Ladeira",
    short: "O day use mais privilegiado do Carnaval de Olinda.",
    cover: "bloco-rosa",
    hero: { type: "image", src: "bloco-rosa" },
    logo: null,
    when: "06 a 09 de fevereiro de 2027",
    where: "Olinda, PE",
    format: "Day use com Open Bar Premium ou Open Bar + Open Food",
    intro:
      "O maior carnaval do mundo merece uma experiência à altura. No coração das ladeiras de Olinda, a DeLux abre a Mansão Moendo para quatro dias de folia com estrutura completa, open bar premium e a vista mais disputada do Carnaval.",
    highlights: [
      ["Sábado 06/02", "Day Use"],
      ["Domingo 07/02", "Day Use"],
      ["Segunda 08/02", "Day Use"],
      ["Terça 09/02", "Day Use"],
    ],
    note: "Ingressos a partir de R$ 350 (Casadinha) e R$ 389 (Day Use), em até 12x.",
    cta: { label: "Comprar ingresso", href: SYMPLA_MOENDO },
    gallery: ["bloco-2024", "bloco-capa", "feijoada-galera", "esbornia-2023"],
    upcoming: true,
  },
  {
    slug: "feijoada-do-rosa",
    name: "Feijoada do Rosa",
    short: "Desde 2015 reunindo gente querida em volta da feijuca mais animada de Recife.",
    cover: "feijoada-foto",
    hero: { type: "image", src: "feijoada-foto" },
    logo: "feijoada-logo",
    when: "Última edição em 28 de novembro de 2026, com Léo Foguete",
    where: "Recife, PE",
    format: "Open de feijoada, abadá customizável e festa até meia-noite",
    intro:
      "Desde 2015, a Feijoada é sobre reunir pessoas queridas, celebrar a vida e criar memórias que ficam com a gente. São mais de 10 anos de história, com abadá, open de feijoada e atrações como Zé Vaqueiro e Léo Foguete.",
    highlights: [
      ["2015", "Primeira edição"],
      ["Zé Vaqueiro", "7ª edição, no Parador"],
      ["Léo Foguete", "Edição 2026"],
      ["Até 00h", "Ô feijuca boa"],
    ],
    note: "Na Feijoada tem abadá, meus amigos. Já pense na customização.",
    cta: { label: "Página oficial", href: "https://www.agenciadelux.com/feijoadadorosa2026" },
    gallery: ["feijoada-poster", "feijoada-capa", "feijoada-galera", "feijoada-2023"],
  },
  {
    slug: "bloco-do-rosa",
    name: "Bloco do Rosa",
    short: "O bloco que leva o rosa da DeLux para o Carnaval.",
    cover: "bloco-2024",
    hero: { type: "image", src: "bloco-rosa" },
    logo: "bloco-logo",
    when: "Edição 2025 em 21 de fevereiro",
    where: "Parador, Recife",
    format: "Bloco de carnaval com abadá",
    intro:
      "Quando o Carnaval chega, o rosa toma conta. O Bloco do Rosa é a versão de carnaval da família da Feijoada: muito abadá, muito brilho e a galera de sempre fazendo o pré mais animado da cidade.",
    highlights: [
      ["21 FEV", "Edição 2025"],
      ["Parador", "Recife"],
      ["#BlocoDoRosa", "Nas redes"],
    ],
    note: "Cadastre-se para receber as novidades do seu bloco favorito.",
    cta: { label: "Página oficial", href: "https://www.agenciadelux.com/blocodorosa2025" },
    gallery: ["bloco-capa", "bloco-2024", "arq-sambinha", "feijoada-2023"],
  },
  {
    slug: "esbornia",
    name: "Esbórnia Recife",
    short: "A festa que virou tradição de março em Recife.",
    cover: "esbornia-foto",
    hero: { type: "image", src: "esbornia-foto" },
    logo: "esbornia-logo",
    when: "Edições 2022, 2023 e 2024",
    where: "Recife, PE",
    format: "Festa open bar",
    intro:
      "A Esbórnia é sobre chegar com os amigos e sair com história. Em 2024, a DeLux sorteou ingressos para o vencedor curtir com mais 3 amigos: você + 3 amigos curtindo a Esbórnia Recife.",
    highlights: [
      ["2022", "Edição"],
      ["2023", "Edição"],
      ["2024", "Você + 3 amigos"],
    ],
    note: null,
    cta: { label: "Página oficial", href: "https://www.agenciadelux.com/esbornia" },
    gallery: ["esbornia-2022", "esbornia-2023", "esbornia-foto"],
  },
  {
    slug: "delux-weekend",
    name: "DeLux Weekend",
    short: "Três dias pé na areia abrindo o verão em Maracaípe.",
    cover: "weekend-fogos",
    hero: { type: "video", src: "weekend-festa", poster: "weekend-fogos" },
    logo: "weekend-logo",
    when: "Feriadão de 07, 08 e 09 de setembro",
    where: "Maracaípe, Ipojuca, PE",
    format: "Beach club e duas noites full open bar",
    intro:
      "No litoral é menos rotina e mais pé na areia. Convidamos pessoas de todos os lugares do país para viver uma experiência que já é tradição no Nordeste: a abertura antecipada do verão. Descubra a felicidade, se jogue nessa viagem e tenha histórias para contar pro resto da vida.",
    highlights: [
      ["Qui 07", "Beach Club com Bruno Be, The Otherz, Pontifexx e Ariel B"],
      ["Sex 08", "Full open bar com Matheus & Kauan, Kevin o Chris, Cat Dealers, Rafa Mesquita e Mario Vilela"],
      ["Sáb 09", "Full open bar, Praia do Rosa"],
    ],
    note: null,
    cta: { label: "Página oficial", href: "https://www.agenciadelux.com/deluxweekend" },
    gallery: ["weekend-poster", "weekend-djs", "weekend-praia", "weekend-dj", "weekend-sunset", "weekend-show"],
    videos: ["weekend-praia"],
  },
  {
    slug: "ddp-pool-party",
    name: "DDP Pool Party",
    short: "Mergulhe nessa open vibe.",
    cover: "ddp-foto",
    hero: { type: "video", src: "ddp", poster: "ddp-aerea" },
    logo: "ddp-logo",
    when: "11 de março, a partir das 12h",
    where: "Pousada Luar",
    format: "Pool party open bar, com Sol",
    intro:
      "Piscina, sol e a trilha da DDP Diretoria. A DDP Pool Party transforma a tarde numa festa de verão de verdade, com ingresso via Pix sem taxa.",
    highlights: [
      ["11 MAR", "12h"],
      ["Pousada Luar", "Local"],
      ["Pix sem taxa", "Ingressos"],
    ],
    note: null,
    cta: { label: "Página oficial", href: "https://www.agenciadelux.com/ddp-pool-party" },
    gallery: ["ddp-foto", "ddp-capa", "ddp-aerea"],
  },
  {
    slug: "delux-na-copa",
    name: "DeLux na Copa",
    short: "A busca pelo hexa com show depois de cada jogo do Brasil.",
    cover: "copa-capa",
    hero: { type: "image", src: "copa-px" },
    logo: "copa-logo",
    when: "24 de novembro a 18 de dezembro",
    where: "Arena F12, Recife",
    format: "Jogos do Brasil no telão com shows",
    intro:
      "A busca pelo hexa começou. Nossa torcida foi convocada para entrar em campo e vibrar na maior competição de futebol do mundo, com show em todo jogo do Brasil na fase de grupos.",
    highlights: [
      ["24 NOV", "Brasil x Sérvia com Mari Fernandez, Vitor Fernandes, DDP Diretoria e Rafa Mesquita"],
      ["28 NOV", "Brasil x Suíça com Tarcísio do Acordeon, Ralk, Deb Lima e Sambar&Love"],
      ["02 DEZ", "Brasil x Camarões com Dubdogz, Lipe Lucena, Helton Lima e Sambarrasta"],
    ],
    note: null,
    cta: { label: "Página oficial", href: "https://www.agenciadelux.com/delux-na-copa" },
    gallery: ["copa-card1", "copa-card3", "copa-card2", "copa-px"],
  },
  {
    slug: "delux-halloween",
    name: "DeLux Halloween",
    short: "Há noites que não se explicam. Apenas se vivem.",
    cover: "halloween-capa",
    hero: { type: "image", src: "halloween-banner" },
    logo: null,
    when: "01 de novembro, sábado",
    where: "Castelo Famiglia Giuliano, Recife",
    format: "Secret guests e full open bar",
    intro:
      "A DeLux Halloween é a experiência mais exclusiva e misteriosa do ano. Uma noite criada para quem entende que o verdadeiro poder está nos detalhes: no som, no olhar, na entrega. Atravesse o portal.",
    highlights: [
      ["01 NOV", "Sábado"],
      ["Secret guests", "Line-up"],
      ["Full open bar", "Formato"],
    ],
    note: "Inscreva-se e receba o seu convite exclusivo.",
    cta: { label: "Página oficial", href: "https://www.agenciadelux.com/deluxhalloween" },
    gallery: ["halloween-poster", "halloween-capa"],
  },
  {
    slug: "vibe-solar",
    name: "Vibe Solar",
    short: "Wellness de manhã e som de praia até o pôr do sol.",
    cover: "vibe-praia",
    hero: { type: "video", src: "vibe", poster: "vibe-praia" },
    logo: null,
    when: "25 e 26 de janeiro, a partir das 12h",
    where: "Maracaípe, Ipojuca, PE",
    format: "Atividades wellness gratuitas e festa de praia, com Sol",
    intro:
      "A energia que vai dominar Maracaípe. A Vibe Solar começa cedo com yoga, surf e funcional, e segue com o som da praia até o sol ir embora.",
    highlights: [
      ["7h", "Yoga com Ceci Beltrão"],
      ["8h", "Surf sessions by Pura Vida"],
      ["10h", "Funcional com Juan Marques"],
      ["12h", "Sunset som de praia, Jimmy, Flyê, Infa Vermelho, Coff Reggae e JV Revérse"],
    ],
    note: null,
    cta: { label: "Página oficial", href: "https://www.agenciadelux.com/vibesolar" },
    gallery: ["vibe-poster", "weekend-praia", "vibe-praia"],
  },
  {
    slug: "running-experience",
    name: "0.0 Running Experience",
    short: "A corrida Heineken 0.0 na Avenida Boa Viagem.",
    cover: "running-foto",
    hero: { type: "image", src: "running-sol" },
    logo: "running-logo",
    when: "14 de dezembro de 2025, às 5h",
    where: "Avenida Boa Viagem, Recife",
    format: "Corrida de 5, 10 ou 15 km",
    intro:
      "Dias incríveis começam com corrida. A segunda corrida Heineken 0.0 do Nordeste, com realização DeLux, ocupou a orla de Boa Viagem com largada no Parque Dona Lindu.",
    highlights: [
      ["5 km", "Retorno no Edf. Rembrant"],
      ["10 km", "Retorno no Cond. Henoch Coutinho"],
      ["15 km", "Retorno no Iate Clube"],
    ],
    note: null,
    cta: { label: "Página oficial", href: "https://www.agenciadelux.com/0-0-running-experience" },
    gallery: ["running-mapa", "running-foto"],
  },
  {
    slug: "f12-house",
    name: "F12 House",
    short: "NBA Finals no telão, open bar e convidados.",
    cover: "f12-capa",
    hero: { type: "image", src: "f12-capa" },
    logo: null,
    when: "15 de junho, às 19h",
    where: "Famiglia Giuliano, Recife",
    format: "Open bar exclusivo para convidados, com F12.bet",
    intro:
      "Mais uma vez, o evento open bar exclusivo para convidados trouxe a Recife uma experiência para verdadeiros campeões: as NBA Finals ao vivo, na F12 House.",
    highlights: [
      ["15 JUN", "19h"],
      ["NBA Finals", "Ao vivo"],
      ["Open bar", "Só convidados"],
    ],
    note: null,
    cta: { label: "Página oficial", href: "https://www.agenciadelux.com/nbafinals2" },
    gallery: ["f12-capa", "arq-projetox"],
  },
];

/* =========================================================
   MÍDIA VALIDADA
   Só entra aqui o que tem origem confirmada (nome do arquivo original, álbum ou página
   da própria DeLux onde a mídia foi publicada). Capas de álbum com texto aplicado ficam de fora.
   card.art = card com a arte oficial da festa (logo + fundo), para festas sem foto limpa.
   hero.type: "video" | "image" | "art"
   ========================================================= */
const MEDIA = {
  // Sem material próprio ainda (evento novo). Foto do Bloco do Rosa (BLOCODOROSA--10.JPG) como clima de carnaval DeLux.
  "mansao-moendo-na-ladeira": {
    cover: "bloco-rosa",
    hero: { type: "image", src: "bloco-rosa" },
    gallery: [],
  },
  // "Feijoada du Rosa 2021-737.jpg" (página feijoada-du-rosa) + arte oficial 2026 (página feijoadadorosa2026)
  "feijoada-do-rosa": {
    card: { art: true, logo: "feijoada-logo", bgImage: "feijoada-bg", dim: 0.25 },
    hero: { type: "image", src: "feijoada-foto" },
    gallery: [], // o cartaz 2026 tem data impressa: fora
  },
  // "_bellaccarneiro_BLOCODOROSA--10.JPG" (home) + logo oficial (página blocodorosa2025)
  "bloco-do-rosa": {
    card: { art: true, logo: "bloco-logo", bg: "#d92a78" },
    hero: { type: "image", src: "bloco-rosa" },
    gallery: [],
  },
  // Nenhuma foto limpa confirmada (a da página original é "HANGOUT42720.jpg", de origem incerta). Usa a arte oficial.
  "esbornia": {
    card: { art: true, logo: "esbornia-logo", bg: "#17120a" },
    hero: { type: "art", logo: "esbornia-logo", colors: ["#f4a11a", "#6b2f0e", "#17120a"] },
    gallery: [],
  },
  // Vídeo da festa publicado na página deluxweekend; artistas do line-up e locação na mesma página
  "delux-weekend": {
    card: { art: true, logo: "weekend-logo", bgImage: "weekend-praia", dim: 0.3 },
    hero: { type: "video", src: "weekend-festa", poster: "weekend-festa" },
    videos: ["weekend-praia"],
    gallery: ["weekend-djs", "weekend-dj", "weekend-sunset", "weekend-show"], // cartaz com data: fora
  },
  // "Comp 1_00087.png" (frame do vídeo da festa) + vídeo da página ddp-pool-party
  "ddp-pool-party": {
    cover: "ddp-foto",
    hero: { type: "video", src: "ddp", poster: "ddp-aerea" },
    gallery: ["ddp-foto", "ddp-aerea"],
  },
  // Sem foto limpa. Fundo e artes oficiais dos jogos (página delux-na-copa)
  "delux-na-copa": {
    card: { art: true, logo: "copa-logo", bgImage: "copa-bg" },
    hero: { type: "art", logo: "copa-logo", bgImage: "copa-bg", colors: ["#1f9d6a", "#f2c200", "#0b3b2a"] },
    gallery: ["copa-card1", "copa-card3", "copa-card2"],
  },
  // Logo recortado do banner oficial (sem data) sobre a textura dos banners da página deluxhalloween
  "delux-halloween": {
    logo: "halloween-logo",
    card: { art: true, logo: "halloween-logo", bgImage: "halloween-bg" },
    hero: { type: "art", logo: "halloween-logo", bgImage: "halloween-bg", colors: ["#e8742a", "#5a1f6b", "#0a0809"] },
    gallery: [],
  },
  // Vídeo e cartaz da página vibesolar
  "vibe-solar": {
    cover: "vibe-praia",
    hero: { type: "video", src: "vibe", poster: "vibe-praia" },
    gallery: ["vibe-poster"],
  },
  // Vídeo e mapa do percurso da página 0-0-running-experience
  "running-experience": {
    card: { art: true, logo: "running-logo", bg: "#0d1a4d" },
    hero: { type: "video", src: "running", poster: "running-sol" },
    gallery: ["running-mapa"],
  },
  // Sem foto limpa; logo oficial (página nbafinals2)
  "f12-house": {
    card: { art: true, logo: "f12-logo", bg: "#0c2414" },
    hero: { type: "art", logo: "f12-logo", colors: ["#2bd96b", "#0c5c2a", "#06140b"] },
    gallery: [],
  },
};
for (const e of events) {
  const m = MEDIA[e.slug];
  if (!m) throw new Error("sem mídia validada para " + e.slug);
  delete e.videos;
  Object.assign(e, m);
}

// Mural "Encontre suas fotos": fotos e trechos de vídeo com origem confirmada
export const wall = [
  { video: "clip-px-confete" },      // aftermovie Projeto X (home)
  { img: "feijoada-foto" },          // Feijoada du Rosa 2021
  { video: "clip-weekend" },         // DeLux Weekend
  { img: "ddp-foto" },               // DDP Pool Party
  { video: "clip-px-fogos" },        // aftermovie Projeto X
  { img: "bloco-rosa" },             // Bloco do Rosa
  { img: "hero-fogo" },              // Projeto X (palco verde)
  { video: "clip-ddp" },             // DDP Pool Party
  { video: "clip-px-galera" },       // aftermovie Projeto X
];
