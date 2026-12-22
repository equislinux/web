import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { LANGS, isLang } from '@/lib/i18n';
import { LEGAL } from '@/lib/legal';

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const copy = LEGAL[lang];
  return {
    title: copy.metaTitle,
    description: copy.metaDescription,
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const copy = LEGAL[lang];

  return (
    <>
      <Navbar lang={lang} path="/legal" />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-14 sm:py-20">
        <header className="flex flex-col items-center gap-4 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
            {copy.kicker}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-50">
            {copy.title}{' '}
            <span className="font-normal italic text-zinc-500 dark:text-zinc-400">
              {copy.titleEm}
            </span>
          </h1>
          <p className="max-w-2xl text-sm leading-7 text-zinc-500 dark:text-zinc-400">
            {copy.intro}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-zinc-400 dark:text-zinc-500">
            <span className="rounded-md border border-zinc-200 px-2.5 py-1 dark:border-zinc-800">
              {copy.updatedLabel}: {copy.updated}
            </span>
            <a
              href={`mailto:${copy.contactEmail}`}
              className="text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 dark:text-zinc-300 dark:decoration-zinc-700 dark:hover:text-zinc-50"
            >
              {copy.contactEmail}
            </a>
          </div>
        </header>

        <nav
          aria-label={copy.tocLabel}
          className="mt-10 border-b border-l border-zinc-200 border-l-zinc-300 py-2 pb-5 pl-4 dark:border-zinc-800 dark:border-l-zinc-700"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
            {copy.tocLabel}
          </span>
          <ol className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {copy.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="inline-flex items-baseline gap-2.5 text-sm text-zinc-700 underline decoration-transparent underline-offset-4 transition-colors hover:text-zinc-950 hover:decoration-zinc-400 dark:text-zinc-300 dark:hover:text-zinc-50 dark:hover:decoration-zinc-600"
                >
                  <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                    {section.number}
                  </span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-8">
          {copy.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`legal-${section.id}`}
              className={`scroll-mt-24 border-b border-l border-zinc-200 border-l-zinc-300 pb-8 pl-4 sm:pl-6 dark:border-zinc-800 dark:border-l-zinc-700 ${
                section.compact ? 'opacity-80' : ''
              }`}
            >
              <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                <span className="font-mono text-[11px] tracking-wider text-zinc-400 dark:text-zinc-500">
                  {section.number}
                </span>
                <h2
                  id={`legal-${section.id}`}
                  className={`font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 ${
                    section.compact ? 'text-lg' : 'text-xl'
                  }`}
                >
                  {section.title}
                </h2>
              </div>
              <div className="space-y-3.5">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={
                      section.compact
                        ? 'text-[13px] leading-6 text-zinc-500 dark:text-zinc-400'
                        : 'text-[15px] leading-7 text-zinc-600 dark:text-zinc-400'
                    }
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((bullet, index) => (
                      <li
                        key={index}
                        className="relative pl-5 text-[14.5px] leading-6 text-zinc-500 dark:text-zinc-400"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 text-zinc-400 dark:text-zinc-500"
                        >
                          —
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>

        <aside className="mt-10 rounded-xl border border-zinc-200 px-6 py-8 text-center dark:border-zinc-800">
          <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            {copy.contactTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            {copy.contactText}
          </p>
          <a
            href={`mailto:${copy.contactEmail}`}
            className="mt-5 inline-flex h-10 items-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {copy.contactEmail} <span aria-hidden="true">&nbsp;↗</span>
          </a>
        </aside>

        <div className="mt-10 text-center">
          <Link
            href={`/${lang}`}
            className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            ← {copy.backHome}
          </Link>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}
