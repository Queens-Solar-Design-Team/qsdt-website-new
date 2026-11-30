import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JoinMenu from '@/components/JoinMenu'
import { projects } from '@/data/projects'

// The three photos on the home page, top to bottom. To swap one, put the file in
// public/images/ and change the path here (see docs/photos.md for the shortlist).
const IMAGES = {
  // 1. Hero: the full-screen photo behind the title and JOIN button. QSEC as it is now,
  //    with the wrap-around glass railing and the solar thermal collector on the front
  //    wall, in late-afternoon light with the limestone tower behind. 2048 px wide
  //    (the earlier copy was 1600, from a messaging app).
  hero: {
    src: '/images/qsec-golden-hour.jpg',
    alt: "The Queen's Solar Education Centre, with rooftop solar panels, a solar thermal collector on its front wall and a glass railing around the deck",
  },
  // 2. "Who we are" section: the 2026–27 executive team on a rooftop. Landscape, 4:3 frame,
  //    cropped from the full-size photo (the earlier copy came from the Instagram post).
  whoWeAre: { src: '/images/exec-team-2026-rooftop.jpg', alt: "The 2026–27 Queen's Solar Design Team executive team" },
  // 3. "The Solar Education Centre" section: QSEC's rooftop solar array (photo 16). Portrait, 4:5 frame.
  qsec: { src: '/images/rooftop-solar.jpg', alt: "QSEC's rooftop solar panels in full sun, with campus behind" },
}

const activeProjects = projects.filter((p) => p.status === 'in_progress').length

const facts = [
  { value: '1988', label: 'Founded' },
  // All members, not just the executives listed on /team. Update by hand.
  { value: '50+', label: 'Team members' },
  { value: String(activeProjects), label: 'Active projects' },
]

const sectionTitle =
  'font-heading text-2xl md:text-3xl font-light uppercase tracking-[0.12em] text-ink'
const textLink =
  'group inline-flex min-h-11 items-center gap-2 font-display text-sm uppercase tracking-[0.2em] text-ink'
const underline =
  'bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]'

export default function Home() {
  return (
    <>
      <Navbar overlay />
      <main>
        {/* Hero. The text sits in the lower third, over the plain parking lot, so it doesn't
            cover the house, its railing or the solar thermal collector. */}
        <section className="relative flex min-h-[100svh] flex-col items-center justify-end overflow-hidden pb-[max(6rem,12svh)] text-white">
          <Image
            src={IMAGES.hero.src}
            alt={IMAGES.hero.alt}
            fill
            priority
            sizes="100vw"
            // Phones: keep the house (and the collector between its windows) in the narrow crop.
            // Wide screens: trim the parking lot rather than the sky.
            className="object-cover object-[40%_50%] md:object-[center_55%]"
          />
          {/* Neutral darken: enough at the top for the nav, light over the house, heaviest
              at the bottom where the gold type sits */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.12)_28%,rgba(0,0,0,0.18)_52%,rgba(0,0,0,0.72)_100%)]" />
          {/* Warm amber at the sides, so the gold title and button belong to the picture.
              Wide screens only: in the narrow phone crop the sides are blue sky, which
              the amber turns olive green. */}
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(150,92,10,0.7)_0%,rgba(150,92,10,0)_28%,rgba(150,92,10,0)_72%,rgba(150,92,10,0.7)_100%)] mix-blend-multiply md:block" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(242,183,5,0.22)_0%,rgba(242,183,5,0)_22%,rgba(242,183,5,0)_78%,rgba(242,183,5,0.22)_100%)] mix-blend-soft-light md:block" />

          <div className="relative z-10 px-6 text-center">
            <h1
              className="hero-in font-heading font-light uppercase leading-[1.1] tracking-[0.08em] text-[2.1rem] sm:text-5xl lg:text-6xl xl:text-7xl text-[#f8d26a] [text-wrap:balance] drop-shadow-[0_2px_14px_rgba(0,0,0,0.55)]"
              style={{ animationDelay: '0.1s' }}
            >
              Queen&rsquo;s Solar Design Team
            </h1>
            <p
              className="hero-in mt-6 flex items-center justify-center gap-x-4 sm:gap-x-6 font-heading font-light italic tracking-[0.06em] text-lg sm:text-2xl lg:text-3xl text-[#f8d26a] drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]"
              style={{ animationDelay: '0.3s' }}
            >
              <span>Design</span>
              <span aria-hidden className="not-italic text-[#f8d26a]">&middot;</span>
              <span>Build</span>
              <span aria-hidden className="not-italic text-[#f8d26a]">&middot;</span>
              <span>Sustain</span>
            </p>
            <div className="hero-in mt-10" style={{ animationDelay: '0.5s' }}>
              <JoinMenu />
            </div>
          </div>
        </section>

        {/* Who we are: text beside photo */}
        <section className="bg-white py-16 md:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className={sectionTitle}>Who we are</h2>
              <p className="mt-6 md:mt-8 text-base md:text-lg leading-relaxed text-ink/75">
                The Queen&apos;s University Solar Design Team is a student team that has been designing and
                building solar-powered systems since 1988. We take projects from first sketch to working
                hardware, and we teach our community what renewable energy can do along the way.
              </p>
              <Link href="/about" className={`${textLink} mt-6 md:mt-10`}>
                <span className={underline}>About the team</span>
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </Link>
            </div>
            <Link href="/team" className="group block overflow-hidden rounded-lg" aria-label="Meet the team">
              <Image
                src={IMAGES.whoWeAre.src}
                alt={IMAGES.whoWeAre.alt}
                width={1248}
                height={936}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
          </div>
        </section>

        {/* QSEC: photo beside text, reversed */}
        <section className="bg-stone py-16 md:py-32">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-2 md:gap-16">
            <Link href="/qsec" className="group block overflow-hidden rounded-lg md:order-first" aria-label="Explore QSEC">
              <Image
                src={IMAGES.qsec.src}
                alt={IMAGES.qsec.alt}
                width={1200}
                height={1600}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-[4/5] w-full object-cover object-[center_40%] transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="order-first md:order-none">
              <h2 className={sectionTitle}>The Solar Education Centre</h2>
              <p className="mt-6 md:mt-8 text-base md:text-lg leading-relaxed text-ink/75">
                QSEC is a fully autonomous home on campus that runs on nothing but sunshine and rainwater.
                Every system in it, from the panels on the roof to the water filtration, is a project our
                members design, build and keep improving.
              </p>
              <Link href="/qsec" className={`${textLink} mt-6 md:mt-10`}>
                <span className={underline}>Explore QSEC</span>
                <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Facts. Light on purpose: the only dark band below the hero is the footer */}
        <section className="bg-white py-14 md:py-20 text-ink">
          <dl className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-6 text-center md:gap-12">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="font-display text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] text-ink/60">{f.label}</dt>
                <dd className="mt-2 md:mt-3 font-heading text-4xl md:text-5xl font-light tracking-wide">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
    </>
  )
}
