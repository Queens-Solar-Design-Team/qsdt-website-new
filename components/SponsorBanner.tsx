import Image from 'next/image'

// The sponsor strip above the footer, on every page.
//
// To add a sponsor:
// 1. Put the logo in public/images/sponsors/. Use a transparent PNG (or SVG) cropped
//    tight to the artwork, with no empty margin, so it lines up with the others.
// 2. Add an entry below with the file's pixel width and height. Add a `url` to make
//    the logo a link.
// Logos are sized by shape (see logoHeight), so a wide wordmark and a tall crest end
// up looking about equally big. No per-logo tuning needed.
interface Sponsor {
  name: string
  logo: string
  width: number
  height: number
  url?: string
}

const SPONSORS: Sponsor[] = [
  { name: "Queen's University", logo: '/images/sponsors/queens-university.png', width: 601, height: 415 },
  { name: 'Smith Engineering', logo: '/images/sponsors/smith-engineering.png', width: 1200, height: 307 },
  { name: 'QSBR Innovations', logo: '/images/sponsors/qsbr-innovations.png', width: 281, height: 174 },
  { name: 'Alma Mater Society (AMS)', logo: '/images/sponsors/ams.png', width: 1000, height: 486 },
]

// Shown height in px: about 52 for a 2:1 logo, shorter for wider ones, taller for
// squarer ones.
function logoHeight(width: number, height: number) {
  return Math.round(52 * Math.pow(width / height / 2, -0.45))
}

function isSafeUrl(url: string): boolean {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

function Logo({ sponsor }: Readonly<{ sponsor: Sponsor }>) {
  const h = logoHeight(sponsor.width, sponsor.height)
  const w = Math.round((h * sponsor.width) / sponsor.height)
  return (
    <Image
      src={sponsor.logo}
      alt={sponsor.name}
      width={w}
      height={h}
      style={{ height: h, width: 'auto' }}
      className="max-w-full object-contain"
    />
  )
}

export default function SponsorBanner() {
  return (
    <section aria-labelledby="sponsors-title" className="border-t border-black/10 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-9 px-6 py-12 md:flex-row md:gap-0 md:py-14">
        <h2
          id="sponsors-title"
          className="shrink-0 font-display text-xs uppercase tracking-[0.3em] text-ink/55 md:flex md:w-44 md:items-center md:self-stretch md:border-r md:border-black/10 md:pr-8"
        >
          Our sponsors
        </h2>
        <ul className="grid w-full grid-cols-2 items-center justify-items-center gap-x-6 gap-y-10 sm:flex sm:flex-1 sm:justify-around sm:gap-x-8 md:pl-8">
          {SPONSORS.map((s) => (
            <li key={s.name} className="flex items-center">
              {s.url && isSafeUrl(s.url) ? (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-opacity hover:opacity-75"
                >
                  <Logo sponsor={s} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <Logo sponsor={s} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
