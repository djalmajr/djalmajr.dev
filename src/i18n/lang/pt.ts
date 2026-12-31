import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Início",
    posts: "Posts",
    portfolio: "Portfólio",
    games: "Jogos",
    cv: "CV",
    tags: "Tags",
    about: "Sobre",
    archives: "Linha do tempo",
    search: "Buscar",
    personal: "Pessoal",
  },
  post: {
    publishedAt: "Publicado em",
    updatedAt: "Atualizado",
    sharePostIntro: "Compartilhe este post:",
    sharePostOn: "Compartilhe este post no {{platform}}",
    sharePostViaEmail: "Compartilhe este post por e-mail",
    tagLabel: "Tags",
    backToTop: "Voltar ao topo",
    tableOfContents: "Nesta página",
    goBack: "Voltar",
    editPage: "Editar página",
    previousPost: "Post anterior",
    nextPost: "Próximo post",
  },
  pagination: {
    prev: "Anterior",
    next: "Próximo",
    page: "Página",
  },
  home: {
    heroTitle: "Olá, eu sou Djalma Jr.",
    heroIntro:
      "Sou desenvolvedor de software. Este é meu espaço de engenharia — escrevo sobre construir software, as ferramentas que uso e as coisas que aprendo pelo caminho. Aqui você encontra meus projetos, o CV e anotações.",
    socialLinks: "Redes sociais",
    featured: "Destaques",
    recentPosts: "Posts recentes",
    allPosts: "Todos os posts",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "Todos os direitos reservados.",
  },
  pages: {
    tagTitle: "Tag",
    tagDesc: "Todos os artigos com a tag",

    tagsTitle: "Tags",
    tagsDesc: "Todas as tags usadas nos posts.",

    postsTitle: "Posts",
    postsDesc: "Todos os artigos que publiquei.",

    projectsTitle: "Portfólio",
    projectsDesc:
      "Uma seleção de coisas que construí e que valem menção — há muitas outras.",

    gamesTitle: "Jogos",
    gamesDesc:
      "Jogos clássicos em outros mundos. Abrem no navegador, sem conta.",
    play: "Jogar",
    sourceCode: "Código-fonte",

    cvTitle: "Currículo",
    cvDesc: "Um pouco da minha trajetória.",
    experience: "Experiência profissional",
    education: "Formação",
    viewExternal: "Ver projeto",

    archivesTitle: "Linha do tempo",
    archivesDesc: "Todos os posts, por data.",

    searchTitle: "Buscar",
    searchDesc: "Buscar qualquer artigo ...",
  },
  a11y: {
    skipToContent: "Pular para o conteúdo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    toggleTheme: "Alternar tema",
    searchPlaceholder: "Buscar posts...",
    noResults: "Nenhum resultado encontrado",
    goToPreviousPage: "Ir para a página anterior",
    goToNextPage: "Ir para a próxima página",
  },
  notFound: {
    title: "404 Não encontrado",
    message: "Página não encontrada",
    goHome: "Voltar para o início",
  },
} satisfies UIStrings;
