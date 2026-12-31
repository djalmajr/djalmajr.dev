import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Home",
    posts: "Posts",
    portfolio: "Portfolio",
    games: "Games",
    cv: "CV",
    tags: "Tags",
    about: "About",
    archives: "Timeline",
    search: "Search",
    personal: "Personal",
  },
  post: {
    publishedAt: "Published at",
    updatedAt: "Updated",
    sharePostIntro: "Share this post:",
    sharePostOn: "Share this post on {{platform}}",
    sharePostViaEmail: "Share this post via email",
    tagLabel: "Tags",
    backToTop: "Back to top",
    tableOfContents: "On this page",
    goBack: "Go back",
    editPage: "Edit page",
    previousPost: "Previous Post",
    nextPost: "Next Post",
  },
  pagination: {
    prev: "Prev",
    next: "Next",
    page: "Page",
  },
  home: {
    heroTitle: "Hi, I'm Djalma Jr.",
    heroIntro:
      "I'm a software developer. This is my engineering space — I write about building software, the tools I use, and the things I learn along the way. You'll find my projects, CV and notes here.",
    socialLinks: "Social Links",
    featured: "Featured",
    recentPosts: "Recent Posts",
    allPosts: "All Posts",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
  },
  pages: {
    tagTitle: "Tag",
    tagDesc: "All the articles with the tag",

    tagsTitle: "Tags",
    tagsDesc: "All the tags used in posts.",

    postsTitle: "Posts",
    postsDesc: "All the articles I've posted.",

    projectsTitle: "Portfolio",
    projectsDesc:
      "A selection of things I've built worth mentioning — there are many more.",

    gamesTitle: "Games",
    gamesDesc:
      "Classic games set in other worlds. They open in the browser, no account needed.",
    play: "Play",
    sourceCode: "Source code",

    cvTitle: "Curriculum Vitae",
    cvDesc: "A bit of my background.",
    experience: "Professional Experience",
    education: "Education",
    viewExternal: "View project",

    archivesTitle: "Timeline",
    archivesDesc: "All posts, by date.",

    searchTitle: "Search",
    searchDesc: "Search any article ...",
  },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    searchPlaceholder: "Search posts...",
    noResults: "No results found",
    goToPreviousPage: "Go to previous page",
    goToNextPage: "Go to next page",
  },
  notFound: {
    title: "404 Not Found",
    message: "Page Not Found",
    goHome: "Go back home",
  },
} satisfies UIStrings;
