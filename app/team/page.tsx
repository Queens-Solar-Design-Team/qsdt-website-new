'use client'

import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { isLocalImage } from '@/lib/images'
import { useEffect, useState } from 'react'

interface TeamMember {
  id: number
  name: string
  role: string
  major: string
  image?: string
  image_url?: string
  bio?: string
  email?: string
}

const initialsOf = (name: string) =>
  name
    .replace(/^Dr\.?\s+/i, '')
    .split(/\s+/)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

function MemberPhoto({ member }: Readonly<{ member: TeamMember }>) {
  const src = (member.image_url || member.image || '').trim()
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="font-heading text-4xl font-light text-ink/35">{initialsOf(member.name)}</span>
      </div>
    )
  }
  // Our own photos: resized to the card by next/image (~15–30 KB each instead of the
  // 50–335 KB originals). The card is at most ~210 px wide; 2 per row on phones.
  if (isLocalImage(src)) {
    return (
      <Image
        src={src}
        alt={member.name}
        fill
        sizes="(min-width: 768px) 210px, (min-width: 640px) 31vw, 47vw"
        onError={() => setFailed(true)}
        className="object-cover object-[center_20%]"
      />
    )
  }
  return (
    // Links from other sites (entered in the admin editor): plain <img>, see lib/images.ts
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={member.name}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-[center_20%]"
    />
  )
}

// Project managers all sit in one "Project Managers" group (like the coordinators),
// ordered by project as listed here so co-managers stay side by side. Each card shows
// the project's name in place of the role, e.g. "QSEC Winter Heating Project Manager"
// shows as "QSEC Winter Heating". The Website Lead counts as the Website project's manager.
const PROJECTS: { name: string; match: (role: string) => boolean }[] = [
  { name: 'QSEC Research & Modeling', match: (r) => r.includes('qsec research') || r.includes('qsec model') },
  { name: 'QSEC Winter Heating', match: (r) => r.includes('qsec winter') },
  { name: 'Off-Grid Water System', match: (r) => r.includes('off-grid') || r.includes('off grid') },
  { name: 'Solar Thermal Heating', match: (r) => r.includes('solar thermal') },
  { name: 'Website', match: (r) => r.includes('website') },
]

const projectIndex = (role: string) => PROJECTS.findIndex((p) => p.match(role.toLowerCase()))

// The project name for a manager card. A project not listed above falls back to the
// role without "Project Manager" ("Ramp Project Manager" → "Ramp").
function projectName(role: string) {
  const i = projectIndex(role)
  if (i >= 0) return PROJECTS[i].name
  return role.replace(/\s*project manager\s*$/i, '').trim() || 'Project Manager'
}

const PROJECT_MANAGERS = 'Project Managers'

// Which group a role belongs to. The first matching rule wins, so order matters
// (e.g. "advisor" is checked before "coordinator").
function groupOf(role: string) {
  const r = role.toLowerCase()
  if (r.includes('faculty') || r.includes('advisor')) return 'Faculty Advisor'
  if (r.includes('captain')) return 'Leadership'
  if (projectIndex(r) >= 0 || r.includes('project manager')) return PROJECT_MANAGERS
  if (r.includes('coordinator')) return 'Coordinators'
  return 'Other Roles'
}

// Groups in the order they're shown on the page
const DISPLAY_ORDER = ['Leadership', PROJECT_MANAGERS, 'Coordinators', 'Other Roles', 'Faculty Advisor']

function groupMembers(members: TeamMember[]) {
  const groups = new Map<string, TeamMember[]>(DISPLAY_ORDER.map((t) => [t, []]))
  for (const m of members) groups.get(groupOf(m.role))!.push(m)
  // Managers of the same project side by side; listed projects first, others after
  const rank = (m: TeamMember) => {
    const i = projectIndex(m.role)
    return i >= 0 ? i : PROJECTS.length
  }
  groups.get(PROJECT_MANAGERS)!.sort((a, b) => rank(a) - rank(b))
  return DISPLAY_ORDER.map((title) => ({ title, members: groups.get(title)! })).filter((g) => g.members.length > 0)
}

function TeamMemberCard({ member, group }: Readonly<{ member: TeamMember; group: string }>) {
  return (
    // 2 per row on phones, 3 on small tablets, 4 from md up (the list is capped at max-w-4xl)
    <li className="w-[calc(50%-0.5rem)] text-center sm:w-[calc(33.333%-1rem)] md:w-[calc(25%-1.125rem)]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-stone">
        <MemberPhoto member={member} />
      </div>
      <h3 className="mt-3.5 font-heading text-base leading-snug text-ink sm:text-[1.0625rem]">{member.name}</h3>
      <p className="mt-1.5 font-display text-[10px] uppercase leading-relaxed tracking-[0.16em] text-ink/60 sm:text-[11px]">
        {group === PROJECT_MANAGERS ? projectName(member.role) : member.role}
      </p>
      {member.major && <p className="mt-1 text-xs text-ink/50 sm:text-[13px]">{member.major}</p>}
    </li>
  )
}

export default function Team() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || ''
        const response = await fetch(`${apiUrl}/api/team`)
        if (!response.ok) {
          throw new Error('Failed to fetch team members')
        }
        const data = await response.json()
        setTeamMembers(data)
      } catch (err) {
        console.error('Error fetching team members:', err)
        setError('Failed to load team members. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchTeamMembers()
  }, [])

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <header className="mx-auto max-w-3xl px-6 pt-16 pb-10 text-center md:pt-24 md:pb-14">
          <h1 className="font-heading text-4xl font-light uppercase tracking-[0.1em] text-ink md:text-5xl">Our Team</h1>
          <p className="mt-5 text-base leading-relaxed text-ink/70 md:text-lg">
            The students, and the advisor, behind every project at QSEC.
          </p>
        </header>

        <div className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          {loading && <p className="text-center text-ink/60">Loading team members…</p>}

          {error && (
            <div className="text-center">
              <p className="mb-6 text-red-700">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="min-h-11 rounded-lg bg-ink px-8 py-3 font-display text-sm uppercase tracking-[0.2em] text-white transition hover:bg-gold hover:text-ink active:scale-[0.98]"
              >
                Retry
              </button>
            </div>
          )}

          {!loading && !error && (
            <div className="space-y-16 md:space-y-20">
              {groupMembers(teamMembers).map((group) => {
                const headingId = `group-${group.title.toLowerCase().replace(/\s+/g, '-')}`
                return (
                  <section key={group.title} aria-labelledby={headingId}>
                    <h2
                      id={headingId}
                      className="mb-8 text-center font-heading text-xl font-light uppercase tracking-[0.12em] text-ink md:mb-10 md:text-2xl"
                    >
                      {group.title}
                    </h2>
                    {/* flex-wrap + justify-center keeps groups of 1 or 2 (and short last rows) centred */}
                    <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-x-4 gap-y-10 sm:gap-x-6">
                      {group.members.map((member) => (
                        <TeamMemberCard key={member.id} member={member} group={group.title} />
                      ))}
                    </ul>
                  </section>
                )
              })}
            </div>
          )}
        </div>

        {/* Light on purpose: the only dark band below the header is the footer */}
        <section id="join" className="scroll-mt-4 bg-stone px-6 py-20 text-center text-ink md:py-28">
          <h2 className="font-heading text-3xl font-light uppercase tracking-[0.12em] md:text-4xl">Join the team</h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg">
            We&rsquo;re always looking for students who want to build real things. There&rsquo;s a place for you
            on QSDT.
          </p>
          {/* Applications go through the team's Linktree (docs/editing-guide.md) */}
          <a
            href="https://linktr.ee/queenssolardesign"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-11 items-center rounded-lg bg-gold px-8 py-3.5 font-display text-sm font-medium uppercase tracking-[0.22em] text-ink transition duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-white active:translate-y-0 active:scale-[0.98]"
          >
            Apply to join
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </section>
      </main>
      <Footer />
    </>
  )
}
