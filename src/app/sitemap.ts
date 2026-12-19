import type { MetadataRoute } from "next";
import { client } from "@/lib/sanity.client";
import { SITE_URL } from "@/lib/site";

type Entry = { slug: string; updatedAt: string };

export const revalidate = 3600;

const STATIC_PATHS = [
  "",
  "/articles",
  "/categories",
  "/authors",
  "/about",
  "/contact",
  "/privacy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const content = await client.fetch<{
    articles: Entry[];
    categories: Entry[];
    authors: Entry[];
    tags: Entry[];
  }>(
    `{
      "articles": *[_type == "article" && status == "published" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt },
      "categories": *[_type == "category" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt },
      "authors": *[_type == "author" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt },
      "tags": *[_type == "tag" && defined(slug.current)]{ "slug": slug.current, "updatedAt": _updatedAt }
    }`
  );

  const toUrls = (base: string, entries: Entry[]) =>
    entries.map(({ slug, updatedAt }) => ({
      url: `${SITE_URL}/${base}/${encodeURIComponent(slug)}`,
      lastModified: updatedAt,
    }));

  return [
    ...STATIC_PATHS.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...toUrls("articles", content.articles),
    ...toUrls("categories", content.categories),
    ...toUrls("authors", content.authors),
    ...toUrls("tags", content.tags),
  ];
}
