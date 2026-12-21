import {useEffect, useState} from 'react';
import {Check, Copy, ExternalLink, Moon, Sun} from 'lucide-react';
import {ArchivalImage} from './components/ArchivalImage';
import {ImageModal} from './components/ImageModal';
import {
  ASSETS,
  HERO_CONTENT,
  INVENTIONS_CONTENT,
  LIFE_CONTENT,
  QUOTE_CONTENT,
  SOURCES_CONTENT,
  TIMELINE_CONTENT,
  type ArchivalAsset,
} from './data/teslaContent';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('tesla-theme');
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeAsset, setActiveAsset] = useState<ArchivalAsset | null>(null);
  const [copiedQuote, setCopiedQuote] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('tesla-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleCopyQuote = async () => {
    const formatted = `"${QUOTE_CONTENT.text}" — ${QUOTE_CONTENT.author}`;
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = formatted;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedQuote(true);
    window.setTimeout(() => setCopiedQuote(false), 2400);
  };

  const primaryInventions = INVENTIONS_CONTENT.items.slice(0, 3);
  const secondaryInventions = INVENTIONS_CONTENT.items.slice(3);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <div className="mx-auto max-w-[1040px] px-6">
        <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6">
          <a
            href="#ust"
            className="flex shrink-0 items-center gap-[10px] whitespace-nowrap text-[22px] font-bold tracking-[0.2px] text-[var(--ink)] no-underline"
          >
            <i
              aria-hidden="true"
              className="inline-block h-[22px] w-[22px] rounded-[50%_50%_50%_4px] bg-[var(--lost-lagoon)]"
            />
            Nikola Tesla
          </a>

          <nav
            aria-label="Ana menü"
            className="hidden items-center gap-6 md:flex"
          >
            <a
              href="#hayati"
              className="shrink-0 whitespace-nowrap text-[16px] text-[var(--muted)] no-underline underline-offset-[5px] transition-colors hover:text-[var(--lost-lagoon)] hover:underline"
            >
              Hayatı
            </a>
            <a
              href="#icatlar"
              className="shrink-0 whitespace-nowrap text-[16px] text-[var(--muted)] no-underline underline-offset-[5px] transition-colors hover:text-[var(--lost-lagoon)] hover:underline"
            >
              İcatlar
            </a>
            <a
              href="#zaman-cizelgesi"
              className="shrink-0 whitespace-nowrap text-[16px] text-[var(--muted)] no-underline underline-offset-[5px] transition-colors hover:text-[var(--lost-lagoon)] hover:underline"
            >
              Zaman Çizelgesi
            </a>
            <a
              href="#kaynakca"
              className="shrink-0 whitespace-nowrap text-[16px] text-[var(--muted)] no-underline underline-offset-[5px] transition-colors hover:text-[var(--lost-lagoon)] hover:underline"
            >
              Kaynakça
            </a>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Koyu temaya geç' : 'Açık temaya geç'}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-[14px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--old-olive)]"
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-4 w-4 text-[var(--lost-lagoon)]" aria-hidden="true" />
                <span>Koyu tema</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4 text-[var(--old-olive)]" aria-hidden="true" />
                <span>Açık tema</span>
              </>
            )}
          </button>

          <nav
            aria-label="Mobil menü"
            className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--line)] pt-3 md:hidden"
          >
            <a
              href="#hayati"
              className="shrink-0 whitespace-nowrap text-[15px] text-[var(--muted)] no-underline hover:text-[var(--lost-lagoon)]"
            >
              Hayatı
            </a>
            <a
              href="#icatlar"
              className="shrink-0 whitespace-nowrap text-[15px] text-[var(--muted)] no-underline hover:text-[var(--lost-lagoon)]"
            >
              İcatlar
            </a>
            <a
              href="#zaman-cizelgesi"
              className="shrink-0 whitespace-nowrap text-[15px] text-[var(--muted)] no-underline hover:text-[var(--lost-lagoon)]"
            >
              Zaman Çizelgesi
            </a>
            <a
              href="#kaynakca"
              className="shrink-0 whitespace-nowrap text-[15px] text-[var(--muted)] no-underline hover:text-[var(--lost-lagoon)]"
            >
              Kaynakça
            </a>
          </nav>
        </header>

        <main id="ust">
          <section className="grid grid-cols-1 items-center gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-[72px]">
            <div>
              <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[var(--old-olive)]">
                {HERO_CONTENT.eyebrow}
              </div>
              <h1 className="my-4 text-[clamp(36px,5.4vw,60px)] font-semibold leading-[1.08]">
                {HERO_CONTENT.titlePrefix}{' '}
                <em className="font-normal italic text-[var(--lost-lagoon)]">
                  {HERO_CONTENT.titleEmphasis}
                </em>
              </h1>
              <p className="mb-6 max-w-[46ch] text-[var(--muted)]">
                {HERO_CONTENT.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#icatlar"
                  className="inline-block whitespace-nowrap rounded-full border-2 border-transparent bg-[var(--lost-lagoon)] px-7 py-3.5 text-[16px] font-semibold text-[var(--on-accent)] no-underline transition-transform duration-200 hover:-translate-y-0.5"
                >
                  İcatlarını gör
                </a>
                <a
                  href="#zaman-cizelgesi"
                  className="inline-block whitespace-nowrap rounded-full border-2 border-[var(--old-olive)] bg-transparent px-7 py-3.5 text-[16px] font-semibold text-[var(--ink)] no-underline transition-colors duration-200 hover:bg-[var(--old-olive)] hover:text-[var(--on-accent)]"
                >
                  Zaman çizelgesi
                </a>
              </div>
            </div>

            <figure className="m-0 w-full max-w-[380px] justify-self-center md:justify-self-end">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[200px] rounded-b-[20px] border border-[var(--line)] bg-[var(--tint-blue)]">
                <ArchivalImage
                  asset={ASSETS.portrait}
                  onSelect={setActiveAsset}
                  className="h-full w-full"
                />
              </div>
              <figcaption className="mt-3 text-center text-[14px] italic text-[var(--muted)]">
                {ASSETS.portrait.caption}
              </figcaption>
            </figure>
          </section>

          <section
            id="kimdir"
            className="border-t border-[var(--line)] py-14 md:py-[64px]"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[0.42fr_1fr] md:gap-10">
              <div>
                <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--old-olive)]">
                  Giriş
                </div>
                <h2 className="mt-2 text-[clamp(26px,3.6vw,36px)] font-semibold leading-[1.15]">
                  {HERO_CONTENT.introHeading}
                </h2>
              </div>
              <p className="m-0 max-w-[65ch] text-[18px] leading-[1.7] text-[var(--ink)]">
                {HERO_CONTENT.introBody}
              </p>
            </div>
          </section>

          <section
            id="hayati"
            className="border-t border-[var(--line)] py-14 md:py-[72px]"
          >
            <h2 className="mb-4 text-[clamp(28px,4vw,40px)] font-semibold leading-[1.12]">
              {LIFE_CONTENT.heading}
            </h2>
            <div className="mt-8 grid grid-cols-1 items-start gap-10 md:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-5 text-[var(--muted)]">
                {LIFE_CONTENT.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className={`m-0 max-w-[60ch] leading-[1.7] ${
                      index === 0 ? 'text-[var(--ink)]' : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <figure className="m-0 overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-3">
                <ArchivalImage
                  asset={ASSETS.teslaEdison}
                  onSelect={setActiveAsset}
                  className="aspect-[16/10] rounded-[12px]"
                />
                <figcaption className="mt-3 px-1 text-[15px] leading-[1.45] text-[var(--muted)]">
                  <strong className="block text-[16px] font-semibold text-[var(--ink)]">
                    {ASSETS.teslaEdison.caption}
                  </strong>
                  Akımlar Savaşı ve New York laboratuvar dönemi
                </figcaption>
              </figure>
            </div>
          </section>

          <section
            id="icatlar"
            className="border-t border-[var(--line)] py-14 md:py-[72px]"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="mb-2 text-[clamp(28px,4vw,40px)] font-semibold leading-[1.12]">
                  {INVENTIONS_CONTENT.heading}
                </h2>
                <p className="m-0 max-w-[54ch] text-[var(--muted)]">
                  Modern elektrik sistemlerinden kablosuz iletişime uzanan temel
                  çalışmalar.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveAsset(ASSETS.fullCollage)}
                className="shrink-0 cursor-pointer whitespace-nowrap border-0 bg-transparent p-0 text-[15px] font-semibold text-[var(--lost-lagoon)] underline underline-offset-4 transition-opacity hover:opacity-80"
              >
                Dörtlü kolajı görüntüle
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              <figure className="m-0 overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)]">
                <ArchivalImage
                  asset={ASSETS.electricArc}
                  onSelect={setActiveAsset}
                  className="aspect-[16/9]"
                />
                <figcaption className="px-4 py-3.5 text-[15px] leading-[1.4] text-[var(--muted)]">
                  <strong className="block text-[17px] font-semibold text-[var(--ink)]">
                    Alternatif Akım (AC) Sistemi
                  </strong>
                  {ASSETS.electricArc.caption}
                </figcaption>
              </figure>

              <figure className="m-0 overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--surface)]">
                <ArchivalImage
                  asset={ASSETS.teslaCoil}
                  onSelect={setActiveAsset}
                  className="aspect-[16/9]"
                />
                <figcaption className="px-4 py-3.5 text-[15px] leading-[1.4] text-[var(--muted)]">
                  <strong className="block text-[17px] font-semibold text-[var(--ink)]">
                    {ASSETS.teslaCoil.caption}
                  </strong>
                  Yüksek frekanslı ve yüksek gerilimli transformatör
                </figcaption>
              </figure>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {primaryInventions.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-6"
                >
                  <div
                    aria-hidden="true"
                    className="mb-4 h-11 w-11 rounded-full"
                    style={{backgroundColor: `var(${item.accentVar})`}}
                  />
                  <h3 className="mb-2 text-[22px] font-semibold leading-[1.25] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-[16px] leading-[1.6] text-[var(--muted)]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {secondaryInventions.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[20px] border border-[var(--line)] bg-[var(--surface)] p-6"
                >
                  <div
                    aria-hidden="true"
                    className="mb-4 h-11 w-11 rounded-full"
                    style={{backgroundColor: `var(${item.accentVar})`}}
                  />
                  <h3 className="mb-2 text-[22px] font-semibold leading-[1.25] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="m-0 text-[16px] leading-[1.6] text-[var(--muted)]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section
            id="zaman-cizelgesi"
            className="border-t border-[var(--line)] py-14 md:py-[72px]"
          >
            <h2 className="mb-2 text-[clamp(28px,4vw,40px)] font-semibold leading-[1.12]">
              {TIMELINE_CONTENT.heading}
            </h2>
            <p className="mb-10 max-w-[52ch] text-[var(--muted)]">
              1856’da Smiljan’dan başlayıp 1943’te New York’a uzanan kronoloji.
            </p>

            <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {TIMELINE_CONTENT.entries.map((entry) => {
                const isWardenclyffe = entry.displayYear === '1901';
                return (
                  <article
                    key={entry.dateLabel}
                    className="grid grid-cols-1 items-baseline gap-3 py-6 md:grid-cols-[200px_1fr] md:gap-10"
                  >
                    <div className="text-[clamp(44px,5.5vw,60px)] font-semibold leading-none text-[var(--lost-lagoon)] tabular-nums">
                      {entry.displayYear}
                    </div>
                    <div>
                      <div className="mb-1.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--old-olive)]">
                        {entry.dateLabel}
                      </div>
                      <p className="m-0 max-w-[62ch] text-[17px] leading-[1.65] text-[var(--ink)]">
                        {isWardenclyffe ? (
                          <>
                            Long Island&apos;da, dünya çapında kablosuz iletişim ve elektrik
                            iletimi yapmayı hedeflediği{' '}
                            <strong className="font-semibold">Wardenclyffe Kulesi</strong>
                            &apos;nin inşasına başladı.
                          </>
                        ) : (
                          entry.description
                        )}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section id="alinti" className="pb-14 pt-6 md:pb-[72px] md:pt-8">
            <div className="rounded-[20px] bg-[var(--lost-lagoon)] px-6 py-12 text-center text-[var(--on-accent)] md:px-10 md:py-[72px]">
              <blockquote className="mx-auto my-0 max-w-[28ch] text-[clamp(24px,3.6vw,38px)] font-normal italic leading-[1.28]">
                “{QUOTE_CONTENT.text}”
              </blockquote>
              <p className="mx-auto mb-8 mt-5 max-w-[44ch] text-[17px] font-semibold opacity-95">
                — {QUOTE_CONTENT.author}
              </p>
              <button
                type="button"
                onClick={handleCopyQuote}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border-0 bg-[var(--bg)] px-7 py-3 text-[16px] font-semibold text-[var(--ink)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                {copiedQuote ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--lost-lagoon)]" aria-hidden="true" />
                    <span>Kopyalandı</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--lost-lagoon)]" aria-hidden="true" />
                    <span>Alıntıyı kopyala</span>
                  </>
                )}
              </button>
            </div>
          </section>

          <section
            id="kaynakca"
            className="border-t border-[var(--line)] py-14 md:py-[72px]"
          >
            <h2 className="mb-2 text-[clamp(28px,4vw,40px)] font-semibold leading-[1.12]">
              {SOURCES_CONTENT.heading}
            </h2>
            <p className="mb-8 max-w-[54ch] text-[var(--muted)]">
              İçerikte yer alan tarihler, icatlar ve hukuki notlar aşağıdaki
              kaynaklara dayanmaktadır.
            </p>

            <ul className="m-0 list-none divide-y divide-[var(--line)] border-y border-[var(--line)] p-0">
              {SOURCES_CONTENT.items.map((source) => (
                <li
                  key={source.url}
                  className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <div className="max-w-[66ch] text-[16px] leading-[1.6] text-[var(--muted)]">
                    <strong className="font-semibold text-[var(--ink)]">
                      {source.publisher}
                    </strong>{' '}
                    — <em className="italic text-[var(--ink)]">{source.title}</em>:{' '}
                    {source.description}.
                  </div>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[15px] font-semibold text-[var(--lost-lagoon)] underline underline-offset-4 transition-opacity hover:opacity-80"
                  >
                    <span>{source.linkLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer className="border-t border-[var(--line)] py-10 text-center text-[15px] text-[var(--muted)]">
          Nikola Tesla · 1856–1943 · Boho Blue · Old Olive · Lost Lagoon
        </footer>
      </div>

      <ImageModal asset={activeAsset} onClose={() => setActiveAsset(null)} />
    </div>
  );
}
