import { useRouter } from "next/router";
import { es } from "i18n/es";
import { en } from "i18n/en";
import { fr } from "i18n/fr";

export const ContactContainer = () => {
  const { locale } = useRouter();
  const copy = locale === "en-US" ? en : locale === "fr-CA" ? fr : es;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto my-12 w-11/12 max-w-6xl scroll-mt-24 text-center md:my-20"
    >
      <div className="rounded-3xl bg-neutral-50 text-black px-5 py-12 md:py-16">
        <h2 id="contact-title" className="text-balance text-3xl font-extrabold tracking-tight md:text-4xl">
          {copy.connectTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-pretty text-lg text-neutral-700">
          {copy.contactDescription}
        </p>
        <a
          href="https://www.linkedin.com/in/ferparrios/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm border border-black bg-white px-6 py-3 text-lg font-bold shadow-sm transition-colors duration-300 hover:bg-black hover:text-white! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          {copy.contactLinkedIn}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 19 19 5M6 5h13v13" />
          </svg>
        </a>
      </div>
    </section>
  );
};
