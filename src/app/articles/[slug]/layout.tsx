import { client } from "@/lib/sanity.client";
import { DEFAULT_SHARE_IMAGE, SITE_NAME } from "@/lib/site";
import { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const article = await client.fetch(
    `
    *[_type == "article" && slug.current == $slug && status == "published"][0] {
      title,
      seoTitle,
      seoDescription,
      intro,
      publishedAt,
      "shareImage": coalesce(socialShareImage.asset->url, hero.asset->url),
      "shareAlt": hero.alt
    }
  `,
    { slug },
    { next: { revalidate: 900 } }
  );

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.intro || undefined;
  const url = `/articles/${slug}`;

  // Facebook, X and others expect 1200x630, so let Sanity crop to that size.
  const image = article.shareImage
    ? {
        url: `${article.shareImage}?w=1200&h=630&fit=crop&fm=jpg&q=85`,
        width: 1200,
        height: 630,
        alt: article.shareAlt || title,
      }
    : DEFAULT_SHARE_IMAGE;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: SITE_NAME,
      url,
      title,
      description,
      publishedTime: article.publishedAt || undefined,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

export default function ArticleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
