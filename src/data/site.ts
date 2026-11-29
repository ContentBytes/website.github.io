export type SiteConfig = {
  name: string;
  tagline: string;
  url: string;
  locale: string;
  email: string;
  socials: {
    instagram: string;
    linkedin: string;

  };
};

export const site: SiteConfig = {
  name: "Content Bytes",
  tagline: "Explore. Share. Learn.",
  url: "https://contentbytes.pl",
  locale: "en",
  email: "hello@contentbytes.pl",
  socials: {
    instagram: "https://www.instagram.com/contentbytes.krk/",
    linkedin: "https://www.linkedin.com/company/content-bytes",

  },
};
