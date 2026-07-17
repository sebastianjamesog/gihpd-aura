// This file auto-generates /robots.txt for search engine crawlers

const SITE_URL = "https://gihpd.com";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
