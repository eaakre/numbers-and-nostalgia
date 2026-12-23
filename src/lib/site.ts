// The public address of the site. On Vercel this picks up the production
// address automatically, including a custom domain once one is connected.
// Set NEXT_PUBLIC_SITE_URL to override it.
function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "https://numbers-and-nostalgia.vercel.app";
}

export const SITE_URL = getSiteUrl();

export const SITE_NAME = "Numbers & Nostalgia";

export const DEFAULT_SHARE_IMAGE = {
  url: "/images/share-default.png",
  width: 1200,
  height: 630,
  alt: "Numbers & Nostalgia",
};

export const YOUTUBE_URL = "https://www.youtube.com/@NumbersandNostalgia";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61588780833169";
export const SOCIAL_LINKS = [YOUTUBE_URL, FACEBOOK_URL];
