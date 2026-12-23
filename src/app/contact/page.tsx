import { FACEBOOK_URL, YOUTUBE_URL } from "@/lib/site";
import { Typography } from "@/components/ui/Typography";

export default function ContactPage() {
  return (
    <main className="max-w-4xl mx-auto p-4">
      <header className="mb-12 text-center">
        <Typography variant="h1" className="mb-4">
          Contact
        </Typography>
        <Typography variant="lead" color="muted">
          I’d love to hear from you, whether it’s a question, a correction or a
          baseball memory.
        </Typography>
      </header>

      <section className="space-y-6">
        <Typography variant="h2" className="mb-2">
          General Inquiries
        </Typography>
        <Typography variant="p" color="muted">
          For general questions or feedback about Numbers & Nostalgia, email me
          at{" "}
          <a
            href="mailto:numbersandnostalgia@gmail.com"
            className="text-blue-600 underline"
          >
            numbersandnostalgia@gmail.com
          </a>
          .
        </Typography>

        <Typography variant="h2" className="mb-2">
          Feedback and Suggestions
        </Typography>
        <Typography variant="p" color="muted">
          Have ideas for new articles or features? Send them to the email above.
        </Typography>

        <Typography variant="h2" className="mb-2">
          Connect on Social Media
        </Typography>
        <Typography variant="p" color="muted">
          Follow Numbers & Nostalgia on:
        </Typography>
        <ul className="list-disc list-inside mt-2">
          {/* <li>
            <a
              href="https://twitter.com/your_twitter"
              className="text-blue-600 underline"
            >
              Twitter
            </a>
          </li> */}
          <li>
            <a href={YOUTUBE_URL} className="text-blue-600 underline">
              YouTube
            </a>
          </li>
          <li>
            <a href={FACEBOOK_URL} className="text-blue-600 underline">
              Facebook
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}

export const metadata = {
  title: "Contact | Numbers & Nostalgia",
  description:
    "Get in touch with Numbers & Nostalgia with a question, a correction or an idea for an article.",
};
