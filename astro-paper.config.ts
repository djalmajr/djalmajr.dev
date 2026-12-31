import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://djalmajr.dev/",
    title: "Djalma Jr.",
    description: "Djalma Jr's personal blog about software development.",
    author: "Djalma Jr.",
    profile: "https://github.com/djalmajr",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "America/Sao_Paulo",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
  },
  socials: [
    { name: "github", url: "https://github.com/djalmajr" },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/djalmajr/",
      linkTitle: "Djalma Jr. on LinkedIn",
    },
    { name: "x", url: "https://x.com/dj4lm4jr" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
