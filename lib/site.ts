// Set NEXT_PUBLIC_SITE_URL in Cloudflare Pages (Settings > Environment variables)
// to your real domain. Canonical URLs, sitemap, Open Graph and JSON-LD all use it.
import { PROFILE } from "./profile";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://abdulraufazhar.pages.dev").replace(/\/$/, "");

export const SITE = {
  name: "Abdul Rauf Azhar",
  title: "Abdul Rauf Azhar | Full-Stack & AI Developer",
  description:
    "Full-stack and AI developer in Rahim Yar Khan, Pakistan. Seven live products, from browser games to AI video tools. Available for freelance work.",
  email: PROFILE.email,
  github: PROFILE.github,
  linkedin: PROFILE.linkedin,
};
