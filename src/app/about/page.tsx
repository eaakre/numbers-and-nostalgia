import { Typography } from "@/components/ui/Typography";
import { SITE_NAME, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import Link from "next/link";
import Script from "next/script";

export default async function AboutPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    mainEntity: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/images/n-and-n-icon.svg`,
      sameAs: SOCIAL_LINKS,
    },
    description:
      "Numbers & Nostalgia is a baseball blog by Erik Aakre, a Minnesota Twins fan, about players, teams and moments, and the stats behind them.",
  };

  return (
    <main className="max-w-4xl mx-auto p-4">
      <Script
        type="application/ld+json"
        id="about-page-jsonld"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="mb-12">
        <Typography variant="h1" className="mb-4">
          About Numbers & Nostalgia
        </Typography>
        <Typography variant="lead">
          I&apos;m Erik Aakre, a Twins fan born and raised in Minnesota. This is
          where I write about baseball and the memories that come with it.
        </Typography>
      </header>

      <section>
        <Typography variant="h2">Where This Comes From</Typography>
        <Typography variant="p">
          I played summer rec ball in northern Minnesota from kindergarten
          through ninth grade, five days a week. At home, I looked at baseball
          cards with my brothers and read baseball encyclopedias, years and
          years of stats.
        </Typography>
        <Typography variant="p" className="mb-10">
          That&apos;s the numbers and the nostalgia. The longer story is in{" "}
          <Link
            href="/articles/baseball-nostalgia"
            className="underline underline-offset-4"
          >
            When Summer Meant Something More
          </Link>
          .
        </Typography>

        <Typography variant="h2">What You&apos;ll Find Here</Typography>
        <Typography variant="p">
          Stories about players, teams and moments, with the stats behind them.
        </Typography>
        <Typography variant="p" className="mb-10">
          One series,{" "}
          <Link href="/categories/war" className="underline underline-offset-4">
            WAR: What Is It Good For?
          </Link>
          , is about the idea that baseball is more than WAR. Kirby Puckett told
          his teammates to jump on his back. Ed Kranepool played more games for
          the Mets than anyone. We remember players for the big moments, the
          clutch plays and the loyalty, and no single stat covers all that.
        </Typography>

        <Typography variant="h2">Say Hello</Typography>
        <Typography variant="p">
          Is there a player I should write about? Do you have a baseball memory
          of your own?{" "}
          <Link href="/contact" className="underline underline-offset-4">
            Send me a note
          </Link>
          . And if I got a number wrong, I want to hear about that, too.
        </Typography>
      </section>
    </main>
  );
}

export const metadata = {
  title: "About | Numbers & Nostalgia",
  description:
    "Numbers & Nostalgia is a baseball blog by Erik Aakre, a Minnesota Twins fan, about players, teams and moments, and the stats behind them.",
};
