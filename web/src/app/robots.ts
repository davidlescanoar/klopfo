import type { MetadataRoute } from "next";

/** Pages that must stay out of search engines say so themselves, which only works if they can be read. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://klopfo.com/sitemap.xml" };
}
