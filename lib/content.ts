import { getClient } from '@/lib/mongo'
import { projects as builtInProjects } from '@/data/projects'

export const getDb = async () => (await getClient()).db('qsdt')

export type Kind = 'projects' | 'team'

export const FIELDS: Record<Kind, string[]> = {
  projects: ['title', 'short_description', 'description', 'status', 'year', 'images', 'image_url'],
  team: ['name', 'role', 'major', 'image_url', 'email', 'bio'],
}
const STATUS: Record<string, string> = {
  completed: 'Completed', in_progress: 'In Progress', planned: 'Planned',
}
export const MAX_TEXT = 5000

export const isKind = (k: string): k is Kind => k in FIELDS

// Only allowed fields are kept; size limits and "no embedded files" are enforced here
export function clean(kind: Kind, input: any): { data?: Record<string, any>; error?: string } {
  const out: Record<string, any> = {}
  for (const f of FIELDS[kind]) {
    const v = input?.[f]
    if (v === undefined) continue
    if (f === 'images') {
      if (!Array.isArray(v) || v.length > 20) return { error: 'Max 20 image links' }
      out[f] = v.map(String)
    } else out[f] = String(v)
  }
  for (const v of Object.values(out).flat() as string[]) {
    if (v.length > MAX_TEXT) return { error: `Text too long (max ${MAX_TEXT} characters)` }
    if (v.startsWith('data:')) return { error: 'Files can\'t be embedded. Use an image link.' }
  }
  // Image links: a file on this site ("/images/...") or a secure web link ("https://...")
  const imageLinks = [out.image_url ?? '', ...(out.images ?? [])].map((v: string) => v.trim()).filter(Boolean)
  for (const v of imageLinks) {
    if (!(v.startsWith('https://') || (v.startsWith('/') && !v.startsWith('//')))) {
      return { error: `Image links must start with https:// or /images/ (got "${v.slice(0, 60)}")` }
    }
  }
  return { data: out }
}

export async function listItems(kind: Kind) {
  const db = await getDb()
  const docs = await db.collection(kind).find({}, { projection: { _id: 0 } }).sort({ id: 1 }).toArray()
  return kind === 'projects'
    ? docs.map((d: any) => ({ ...d, status_display: STATUS[d.status] ?? d.status }))
    : docs
}

// Built-in projects (data/projects.ts) merged with database edits: a database item
// overrides the built-in one with the same id. Falls back to the built-in list if the
// database is unreachable. Used by GET /api/projects and the sitemap.
export async function listProjectsWithDefaults(): Promise<any[]> {
  try {
    const saved: any[] = await listItems('projects')
    const savedIds = new Set(saved.map((p) => p.id))
    const staticOnly = (builtInProjects as any[]).filter((p) => !savedIds.has(p.id))
    return [...staticOnly, ...saved].sort((a, b) => a.id - b.id)
  } catch (err) {
    console.error(err)
    return builtInProjects // database down? the site still works
  }
}
