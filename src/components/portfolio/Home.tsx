'use client'

import React, { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Circle,
  Code2,
  Command,
  Github,
  Linkedin,
  Mail,
  Menu,
  MonitorCog,
  Moon,
  Palette,
  Send,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { ThemeSwitcher } from '@/components/ui/theme-switcher'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { cn } from '@/lib/utils'
import type {
  Certification,
  Education as EducationDoc,
  Experience as ExperienceDoc,
  Media,
  Project as ProjectDoc,
  Skill,
  UserProfile,
} from '@/payload-types'

type View = 'overview' | 'projects' | 'experience' | 'skills' | 'contact'
type Theme = 'cyan' | 'matrix' | 'amber' | 'monokai' | 'slate'

const navItems: { id: View; label: string; command: string }[] = [
  { id: 'overview', label: 'Overview', command: '~/' },
  { id: 'projects', label: 'Projects', command: 'ls ./projects' },
  { id: 'experience', label: 'Experience', command: 'git log' },
  { id: 'skills', label: 'Skills', command: 'cat skills.json' },
  { id: 'contact', label: 'Contact', command: './contact.sh' },
]

const themes: { id: Theme; label: string; color: string }[] = [
  { id: 'cyan', label: 'Electric Cyan', color: 'bg-signal' },
  { id: 'matrix', label: 'Matrix Green', color: 'bg-theme-matrix' },
  { id: 'amber', label: 'Cyber Amber', color: 'bg-theme-amber' },
  { id: 'monokai', label: 'Monokai', color: 'bg-theme-monokai' },
  { id: 'slate', label: 'Minimal Slate', color: 'bg-theme-slate' },
]

function formatYear(dateStr?: string | null): string {
  if (!dateStr) return ''
  const year = new Date(dateStr).getFullYear()
  return Number.isNaN(year) ? '' : String(year)
}

function getInitials(name?: string | null, fallback = 'PF'): string {
  if (!name) return fallback.slice(0, 2).toUpperCase()
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return fallback.slice(0, 2).toUpperCase()
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function getContactEmail(profile?: UserProfile): string | undefined {
  if (profile?.contactEmail) return profile.contactEmail
  if (profile?.user && typeof profile.user === 'object') {
    return profile.user.email
  }
  return undefined
}

interface HomeProps {
  className?: string
  profile?: UserProfile
  projects?: ProjectDoc[]
  experiences?: ExperienceDoc[]
  educations?: EducationDoc[]
  certifications?: Certification[]
  skills?: Skill[]
  pending?: boolean
}

export function Home({
  className,
  profile,
  projects = [],
  experiences = [],
  educations = [],
  certifications = [],
  skills = [],
}: HomeProps) {
  const handle = profile?.identifier || 'portfolio'
  const initials = getInitials(profile?.fullName, handle)
  const headerTagline = profile?.tagline || profile?.progressiveText || ''
  const availability = profile?.availability || ''
  const { theme: colorMode, setTheme: setColorMode, resolvedTheme } = useTheme()
  const [view, setView] = useState<View>('overview')
  const [theme, setTheme] = useState<Theme>('cyan')
  const [scanlines, setScanlines] = useState(true)
  const [sound, setSound] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectDoc | null>(null)
  const [history, setHistory] = useState<string[]>([
    'system initialized',
    'session restored — welcome back',
  ])
  const [command, setCommand] = useState('')
  const commandRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const playClick = () => {
    if (!sound) return
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(800, ctx.currentTime)
      gain.gain.setValueAtTime(0.02, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 0.05)
    } catch (_) {}
  }

  const runCommand = (raw: string) => {
    playClick()
    const input = raw.trim().toLowerCase()
    setCommand('')
    if (!input) return
    const commandMap: Record<string, View> = {
      'cat bio': 'overview',
      bio: 'overview',
      'ls projects': 'projects',
      projects: 'projects',
      'cat experience': 'experience',
      experience: 'experience',
      skills: 'skills',
      contact: 'contact',
    }
    if (input === 'clear') {
      setHistory([])
      return
    }
    if (input === 'help') {
      setHistory((items) => [
        ...items.slice(-2),
        '$ help',
        'commands: cat bio · ls projects · cat experience · skills · contact · theme · light · dark · clear',
      ])
      return
    }
    if (input === 'light' || input === 'dark' || input === 'system') {
      setColorMode(input)
      setPaletteOpen(false)
      setHistory((items) => [...items.slice(-2), `$ ${input}`, `color mode set to ${input}`])
      return
    }
    if (input === 'mode') {
      const nextMode = resolvedTheme === 'dark' ? 'light' : 'dark'
      setColorMode(nextMode)
      setPaletteOpen(false)
      setHistory((items) => [...items.slice(-2), `$ mode`, `color mode set to ${nextMode}`])
      return
    }
    if (input === 'theme') {
      const order: Theme[] = ['cyan', 'matrix', 'amber', 'monokai', 'slate']
      const next = order[(order.indexOf(theme) + 1) % order.length] ?? 'cyan'
      setTheme(next)
      setHistory((items) => [...items.slice(-2), `$ theme`, `theme changed to ${next}`])
      return
    }
    const nextView = commandMap[input]
    if (nextView) {
      setView(nextView)
      setPaletteOpen(false)
      setHistory((items) => [...items.slice(-2), `$ ${input}`, `opened ${nextView}`])
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    setHistory((items) => [
      ...items.slice(-2),
      `$ ${input}`,
      `command not found: ${input}. try 'help'`,
    ])
  }

  const navigate = (next: View) => {
    playClick()
    setView(next)
    setHistory((items) => [
      ...items.slice(-2),
      `$ ${navItems.find((item) => item.id === next)?.command}`,
      `opened ${next}`,
    ])
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div
      data-theme={theme}
      className={cn(
        'portfolio min-h-screen bg-background text-foreground',
        scanlines && 'scanlines',
        className,
      )}
    >
      <header className="sticky top-0 z-40 border-b-2 border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 md:px-8">
          <button
            onClick={() => navigate('overview')}
            className="flex items-center gap-3 text-left focus:outline-none"
            aria-label="Go to overview"
          >
            <span className="grid size-8 place-items-center border-2 border-signal/40 bg-signal/10 font-mono text-sm font-bold text-signal">
              {initials}
            </span>
            <span>
              <span className="block text-sm font-semibold leading-none">{handle}</span>
              {headerTagline && (
                <span className="mt-1 block font-mono text-[10px] text-muted-foreground">
                  {headerTagline}
                </span>
              )}
            </span>
          </button>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                size="sm"
                onClick={() => navigate(item.id)}
                className={cn(
                  'font-mono text-xs text-muted-foreground hover:text-foreground',
                  view === item.id && 'bg-accent text-signal font-semibold',
                )}
              >
                {item.label}
              </Button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeSwitcher
              value={(colorMode as 'light' | 'dark' | 'system') ?? 'dark'}
              onChange={setColorMode}
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPaletteOpen(true)}
              className="hidden border-border bg-surface font-mono text-xs text-muted-foreground sm:flex"
            >
              <Command className="size-3.5 mr-1" /> Command{' '}
              <kbd className="ml-1 text-[10px] bg-accent px-1 rounded">⌘K</kbd>
            </Button>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open navigation"
                >
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent className="border-border bg-background">
                <SheetHeader>
                  <SheetTitle className="font-mono">navigation.sh</SheetTitle>
                  <SheetDescription>Jump to a portfolio view.</SheetDescription>
                </SheetHeader>
                <div className="mt-8 grid gap-2">
                  {navItems.map((item) => (
                    <Button
                      key={item.id}
                      variant={view === item.id ? 'secondary' : 'ghost'}
                      className="justify-start font-mono"
                      onClick={() => navigate(item.id)}
                    >
                      <ChevronRight className="mr-2 size-4" />
                      {item.label}
                    </Button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-4 py-6 md:px-8 md:py-10">
        <div className="terminal-shell overflow-hidden border-2 border-border bg-surface shadow-2xl">
          <TerminalChrome
            theme={theme}
            setTheme={setTheme}
            scanlines={scanlines}
            setScanlines={setScanlines}
            sound={sound}
            setSound={setSound}
          />
          <div className="grid min-h-[720px] lg:grid-cols-[232px_1fr]">
            <aside className="hidden border-r-2 border-border bg-panel/50 p-4 lg:block">
              <p className="mb-3 px-2 font-mono text-[10px] uppercase text-muted-foreground">
                Explorer
              </p>
              <div className="space-y-1">
                {navItems.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={cn(
                      'group flex w-full items-center gap-3 border-l-2 border-transparent px-3 py-2.5 text-left text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                      view === item.id && 'border-signal bg-accent text-foreground font-medium',
                    )}
                  >
                    <span className="font-mono text-[10px] text-muted-foreground">
                      0{index + 1}
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>
            </aside>
            <section className="min-w-0">
              <div className="flex h-11 items-center gap-2 overflow-x-auto border-b-2 border-border bg-panel px-4 font-mono text-[11px] text-muted-foreground">
                <span className="text-signal">user@{handle}</span>
                <span>:</span>
                <span>~/{view === 'overview' ? '' : view}</span>
                <span className="text-signal">$</span>
                <span>{navItems.find((item) => item.id === view)?.command}</span>
              </div>
              <div className="view-stage p-5 sm:p-8 lg:p-10" key={view}>
                {view === 'overview' && (
                  <Overview
                    onNavigate={navigate}
                    profile={profile}
                    projectsCount={projects.length}
                  />
                )}
                {view === 'projects' && (
                  <Projects projects={projects} onSelect={setSelectedProject} />
                )}
                {view === 'experience' && (
                  <Experience
                    experiences={experiences}
                    educations={educations}
                    certifications={certifications}
                  />
                )}
                {view === 'skills' && <Skills skills={skills} />}
                {view === 'contact' && <Contact profile={profile} />}
              </div>
            </section>
          </div>
          <CommandBar
            handle={handle}
            history={history}
            command={command}
            setCommand={setCommand}
            runCommand={runCommand}
            inputRef={commandRef}
          />
          <footer className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-border bg-panel px-4 py-2 font-mono text-[10px] text-muted-foreground">
            <div className="flex items-center gap-4">
              {availability && (
                <span className="flex items-center gap-1.5 text-success font-medium uppercase">
                  <span className="size-1.5 rounded-full bg-success pulse-dot" /> {availability}
                </span>
              )}
              <span>BRANCH: main</span>
            </div>
            <div className="flex items-center gap-4">
              <span>UTF-8</span>
              <span>LATENCY: 18ms</span>
              <span>UTC+1</span>
            </div>
          </footer>
        </div>
      </main>

      <CommandPalette
        open={paletteOpen}
        setOpen={setPaletteOpen}
        runCommand={runCommand}
      />
      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}

function TerminalChrome({
  theme,
  setTheme,
  scanlines,
  setScanlines,
  sound,
  setSound,
}: {
  theme: Theme
  setTheme: (theme: Theme) => void
  scanlines: boolean
  setScanlines: (value: boolean) => void
  sound: boolean
  setSound: (value: boolean) => void
}) {
  const [showThemes, setShowThemes] = useState(false)
  return (
    <div className="relative flex h-12 items-center justify-between border-b-2 border-border bg-panel px-4">
      <div className="flex gap-2" aria-label="Window controls">
        <span className="size-2.5 rounded-full bg-window-red" />
        <span className="size-2.5 rounded-full bg-window-yellow" />
        <span className="size-2.5 rounded-full bg-window-green" />
      </div>
      <div className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 font-mono text-[10px] text-muted-foreground">
        <Terminal className="size-3" /> portfolio — zsh
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="size-7 text-muted-foreground hover:text-foreground"
          onClick={() => setShowThemes(!showThemes)}
          aria-label="Choose color theme"
        >
          <Palette className="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="size-7 text-muted-foreground hover:text-foreground"
          onClick={() => setSound(!sound)}
          aria-label={sound ? 'Mute interface sounds' : 'Enable interface sounds'}
        >
          {sound ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
        </Button>
      </div>
      {showThemes && (
        <div className="absolute right-3 top-10 z-30 w-52 border-2 border-border bg-popover p-2 shadow-2xl">
          {themes.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setTheme(item.id)
                setShowThemes(false)
              }}
              className="flex w-full items-center gap-3 px-3 py-2 text-left text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <span className={cn('size-2.5 rounded-full', item.color)} />
              {item.label}
              {theme === item.id && <Check className="ml-auto size-3 text-signal" />}
            </button>
          ))}
          <div className="mt-2 flex items-center justify-between border-t-2 border-border px-3 pt-3 text-xs text-muted-foreground">
            <span>Scanlines</span>
            <Switch checked={scanlines} onCheckedChange={setScanlines} />
          </div>
        </div>
      )}
    </div>
  )
}

function Overview({
  onNavigate,
  profile,
  projectsCount,
}: {
  onNavigate: (view: View) => void
  profile?: UserProfile
  projectsCount: number
}) {
  const avatarUrl =
    profile?.avatar && typeof profile.avatar === 'object' ? (profile.avatar as Media).url : null
  const githubUrl = profile?.github || undefined
  const linkedinUrl = profile?.linkedin || undefined
  const email = getContactEmail(profile)
  const displayName = profile?.fullName || profile?.identifier || 'Portfolio'
  const nameWords = displayName.trim().split(/\s+/)
  const lastWord = nameWords.length > 1 ? nameWords.pop() : null
  const leadingName = nameWords.join(' ')
  const yearsCount = profile?.experienceYearsCount
  const totalProjects = profile?.projectsCount ?? projectsCount

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8 flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <span className="text-signal">01</span>
        <span>/</span>
        <span>SYSTEM OVERVIEW</span>
        <span className="h-0.5 flex-1 bg-border" />
      </div>
      <div className="grid items-start gap-10 xl:grid-cols-[1fr_300px]">
        <div>
          <p className="mb-4 font-mono text-xs text-signal">&gt; whoami</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.03] sm:text-6xl lg:text-7xl">
            {leadingName}
            {lastWord && (
              <>
                <br />
                <span className="text-muted-foreground">{lastWord}.</span>
              </>
            )}
          </h1>
          {profile?.progressiveText && (
            <p className="mt-5 font-mono text-sm text-signal">
              <span className="typing-line">{profile.progressiveText}</span>
            </p>
          )}
          {profile?.description && (
            <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              {profile.description}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              onClick={() => onNavigate('projects')}
              className="h-11 rounded-none bg-signal px-5 font-mono text-xs text-signal-foreground hover:bg-signal/90 font-semibold"
            >
              Explore work <ArrowDownRight className="ml-1 size-4" />
            </Button>
            {email && (
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-none border-2 border-border bg-transparent px-5 font-mono text-xs hover:bg-accent"
              >
                <a href={`mailto:${email}`}>
                  Start a conversation <Mail className="ml-1 size-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
        <div className="border-2 border-border bg-panel p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-muted-foreground">PROFILE.JSON</span>
            <Circle className="size-2 fill-success text-success" />
          </div>
          {avatarUrl && (
            <div className="mt-4 overflow-hidden border-2 border-border aspect-square w-24 mx-auto sm:w-32">
              <img
                src={avatarUrl}
                alt={`${displayName} avatar`}
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <pre className="mt-5 whitespace-pre-wrap font-mono text-xs leading-7 text-muted-foreground">
            <span className="text-signal">{'{'}</span>
            {profile?.location && (
              <>
                {`\n  `}
                <span className="text-code-key">&quot;location&quot;</span>:{' '}
                <span className="text-code-string">&quot;{profile.location}&quot;</span>,
              </>
            )}
            {yearsCount != null && (
              <>
                {`\n  `}
                <span className="text-code-key">&quot;experience&quot;</span>:{' '}
                <span className="text-code-number">&quot;{yearsCount}+ years&quot;</span>,
              </>
            )}
            {`\n  `}
            <span className="text-code-key">&quot;projects&quot;</span>:{' '}
            <span className="text-code-number">{totalProjects}</span>
            {profile?.availability && (
              <>
                ,{`\n  `}
                <span className="text-code-key">&quot;status&quot;</span>:{' '}
                <span className="text-code-string">&quot;{profile.availability}&quot;</span>
              </>
            )}
            {`\n`}
            <span className="text-signal">{'}'}</span>
          </pre>
          {(githubUrl || linkedinUrl || email) && (
            <div className="mt-5 flex justify-center gap-2 border-t-2 border-border pt-4">
              {githubUrl && (
                <Button
                  asChild
                  size="icon"
                  variant="ghost"
                  className="text-muted-foreground hover:text-signal"
                >
                  <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <Github className="size-4" />
                  </a>
                </Button>
              )}
              {linkedinUrl && (
                <Button
                  asChild
                  size="icon"
                  variant="ghost"
                  className="text-muted-foreground hover:text-signal"
                >
                  <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <Linkedin className="size-4" />
                  </a>
                </Button>
              )}
              {email && (
                <Button
                  asChild
                  size="icon"
                  variant="ghost"
                  className="text-muted-foreground hover:text-signal"
                >
                  <a href={`mailto:${email}`} aria-label="Email">
                    <Mail className="size-4" />
                  </a>
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="mt-14 grid border-y-2 border-border sm:grid-cols-3">
        {[
          [yearsCount != null ? `${String(yearsCount).padStart(2, '0')}+` : '00', 'Years shipping'],
          [String(totalProjects), 'Projects completed'],
          ['∞', 'Curiosity index'],
        ].map(([value, label], index) => (
          <div
            key={label}
            className={cn(
              'py-6 sm:px-7',
              index > 0 && 'border-t-2 border-border sm:border-l-2 sm:border-t-0',
            )}
          >
            <p className="font-mono text-3xl font-semibold text-signal">{value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function SectionHead({
  index,
  title,
  subtitle,
}: {
  index: string
  title: string
  subtitle: string
}) {
  return (
    <div className="mb-9">
      <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
        <span className="text-signal">{index}</span>
        <span>/</span>
        <span>{title.toUpperCase()}</span>
        <span className="h-0.5 flex-1 bg-border" />
      </div>
      <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{subtitle}</p>
    </div>
  )
}

function getProjectImageUrl(project: ProjectDoc): string | undefined {
  if (!project.image?.length) return undefined
  const first = project.image[0]
  if (typeof first === 'object' && first !== null && 'url' in first) {
    return first.url ?? undefined
  }
  return undefined
}

function getProjectStack(project: ProjectDoc): string[] {
  if (!project.skills?.length) return []
  return project.skills
    .map((skill) => (typeof skill === 'object' && skill !== null ? skill.name : null))
    .filter((name): name is string => Boolean(name))
}

function Projects({
  projects,
  onSelect,
}: {
  projects: ProjectDoc[]
  onSelect: (project: ProjectDoc) => void
}) {
  return (
    <div className="mx-auto max-w-5xl">
      <SectionHead
        index="02"
        title="Selected projects"
        subtitle="Production systems, useful tools, and purposeful experiments."
      />
      {projects.length === 0 ? (
        <div className="border-2 border-border bg-panel p-8 font-mono text-xs text-muted-foreground">
          No projects found in database.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => {
            const imageUrl = getProjectImageUrl(project)
            const stack = getProjectStack(project)
            const year = formatYear(project.startDate)
            const kicker = [project.status, year].filter(Boolean).join(' · ')
            const featured = index === 0 && Boolean(imageUrl)

            return (
              <article
                key={project.id}
                className={cn(
                  'project-card group relative overflow-hidden border-2 border-border bg-panel',
                  featured && 'md:col-span-2 md:grid md:grid-cols-[1.1fr_.9fr]',
                )}
              >
                {imageUrl && (
                  <div className="relative aspect-[16/9] overflow-hidden border-b-2 border-border md:aspect-auto md:border-b-0 md:border-r-2">
                    <img
                      src={imageUrl}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.025]"
                    />
                    <div className="absolute inset-0 bg-image-shade" />
                  </div>
                )}
                <div className="flex min-h-[260px] flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      {kicker && (
                        <p className="font-mono text-[10px] uppercase text-signal font-semibold">
                          {kicker}
                        </p>
                      )}
                      <h2 className="mt-2 text-2xl font-bold">{project.title}</h2>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  {project.description && (
                    <p className="mt-5 text-sm leading-6 text-muted-foreground font-sans">
                      {project.description}
                    </p>
                  )}
                  {stack.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {stack.map((tech) => (
                        <span
                          key={tech}
                          className="border-2 border-border bg-background px-2 py-1 font-mono text-[10px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto flex items-center gap-2 pt-7">
                    <Button
                      variant="outline"
                      size="sm"
                      className="rounded-none font-mono text-[11px]"
                      onClick={() => onSelect(project)}
                    >
                      Inspect <ChevronRight className="ml-1 size-3.5" />
                    </Button>
                    {project.githubUrl && (
                      <Button asChild variant="ghost" size="icon">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} on GitHub`}
                        >
                          <Github className="size-4" />
                        </a>
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button asChild variant="ghost" size="icon">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visit ${project.title}`}
                        >
                          <ArrowUpRight className="size-4" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

function Experience({
  experiences,
  educations,
  certifications,
}: {
  experiences: ExperienceDoc[]
  educations: EducationDoc[]
  certifications: Certification[]
}) {
  const hasCredentials = educations.length > 0 || certifications.length > 0

  return (
    <div className="mx-auto max-w-4xl">
      <SectionHead
        index="03"
        title="Career log"
        subtitle="A record of shipped systems, expanding responsibilities, and continued learning."
      />
      <div className="mb-8 border-2 border-border bg-panel p-4 font-mono text-xs text-muted-foreground">
        <span className="text-signal">$</span> git log --graph --all --decorate
      </div>
      {experiences.length === 0 ? (
        <div className="mb-8 border-2 border-border bg-panel p-8 font-mono text-xs text-muted-foreground">
          No experience entries found in database.
        </div>
      ) : (
        <div>
          {experiences.map((item, index) => {
            const hash = String(item.id).padStart(7, '0')
            const date = `${formatYear(item.startDate)} — ${item.endDate ? formatYear(item.endDate) : 'PRESENT'}`
            const location = [item.location, item.presence].filter(Boolean).join(' · ')
            const details = (item.description || [])
              .map((d) => d.text)
              .filter((text): text is string => Boolean(text))

            return (
              <article key={item.id} className="grid grid-cols-[24px_1fr] gap-4">
                <div className="relative flex justify-center">
                  <span className="relative z-10 mt-2 size-2.5 rounded-full border-2 border-signal bg-background" />
                  {index < experiences.length - 1 && (
                    <span className="absolute bottom-0 top-4 w-0.5 bg-border" />
                  )}
                </div>
                <div className="pb-10">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                    <span className="bg-signal/15 px-2 py-1 text-signal font-semibold">
                      {hash}
                    </span>
                    <span className="text-muted-foreground">{date}</span>
                    {location && <span className="text-muted-foreground">· {location}</span>}
                  </div>
                  {item.title && <h2 className="mt-4 text-xl font-bold">{item.title}</h2>}
                  {item.company && (
                    <p className="mt-1 text-sm text-signal font-mono">@ {item.company}</p>
                  )}
                  {details.length > 0 && (
                    <div className="mt-4 max-w-2xl space-y-2 text-sm leading-7 text-muted-foreground font-sans">
                      {details.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
      {hasCredentials && (
        <div className="grid gap-3 border-t-2 border-border pt-8 md:grid-cols-2">
          {educations.map((edu) => {
            const period = `${formatYear(edu.startDate)} — ${edu.endDate ? formatYear(edu.endDate) : 'Present'}`
            const meta = [edu.institution, period].filter(Boolean).join(' · ')
            return (
              <Education
                key={`edu-${edu.id}`}
                label="EDUCATION_NODE"
                title={edu.title || ''}
                meta={meta}
              />
            )
          })}
          {certifications.map((cert) => {
            const year = formatYear(cert.issued)
            const meta = [cert.issuer, year].filter(Boolean).join(' · ')
            return (
              <Education
                key={`cert-${cert.id}`}
                label="CERTIFIED_NODE"
                title={cert.title || ''}
                meta={meta}
              />
            )
          })}
        </div>
      )}
    </div>
  )
}

function Education({ label, title, meta }: { label: string; title: string; meta: string }) {
  return (
    <div className="border-2 border-border bg-panel p-4">
      <p className="font-mono text-[10px] text-signal font-semibold">{label}</p>
      <h3 className="mt-2 text-sm font-semibold">{title}</h3>
      {meta && <p className="mt-2 text-xs text-muted-foreground">{meta}</p>}
    </div>
  )
}

function Skills({ skills }: { skills: Skill[] }) {
  const grouped = useMemo(() => {
    const map = new Map<string, Skill[]>()
    for (const skill of skills) {
      const cat = skill.category?.trim() || 'Skills'
      const list = map.get(cat) ?? []
      list.push(skill)
      map.set(cat, list)
    }
    return Array.from(map.entries())
  }, [skills])

  return (
    <div className="mx-auto max-w-5xl">
      <SectionHead
        index="04"
        title="Capability matrix"
        subtitle="A pragmatic toolkit for taking products from architecture to a dependable release."
      />
      {grouped.length === 0 ? (
        <div className="border-2 border-border bg-panel p-8 font-mono text-xs text-muted-foreground">
          No skills found in database.
        </div>
      ) : (
        <div className="grid gap-0.5 border-2 border-border bg-border md:grid-cols-2">
          {grouped.map(([category, items], index) => (
            <div
              key={category}
              className={cn(
                'bg-panel p-6',
                grouped.length % 2 === 1 && index === grouped.length - 1 && 'md:col-span-2',
              )}
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-mono text-xs text-signal font-semibold">
                  {category.toUpperCase()}
                </h2>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill.id}
                    className="group flex items-center gap-2 border-2 border-border bg-background px-3 py-2 text-xs text-muted-foreground transition hover:border-signal/50 hover:text-foreground font-mono"
                  >
                    <span className="size-1 bg-signal opacity-60 transition group-hover:opacity-100" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Contact({ profile }: { profile?: UserProfile }) {
  const [sent, setSent] = useState(false)
  const handle = profile?.identifier || 'portfolio'
  const contactEmail = getContactEmail(profile)
  const githubUrl = profile?.github || undefined
  const linkedinUrl = profile?.linkedin || undefined

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!contactEmail) return
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
      alert('Please fill out all fields with valid details.')
      return
    }
    setSent(true)
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      `Portfolio inquiry from ${name}`,
    )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`)}`
  }

  return (
    <div className="mx-auto max-w-4xl">
      <SectionHead
        index="05"
        title="Open a channel"
        subtitle="Have a product to build, a system to untangle, or an idea worth shipping? Send a signal."
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_1.35fr]">
        <div>
          <p className="font-mono text-xs text-signal">{handle} sendmail \</p>
          {contactEmail && (
            <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
              --to {contactEmail}
            </p>
          )}
          <h2 className="mt-8 text-3xl font-bold">Let’s build something that holds up.</h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            Available for select freelance work, technical partnerships, and product engineering
            roles.
          </p>
          {(githubUrl || linkedinUrl) && (
            <div className="mt-8 flex gap-2">
              {githubUrl && (
                <Button asChild variant="outline" size="icon">
                  <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <Github className="size-4" />
                  </a>
                </Button>
              )}
              {linkedinUrl && (
                <Button asChild variant="outline" size="icon">
                  <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <Linkedin className="size-4" />
                  </a>
                </Button>
              )}
            </div>
          )}
        </div>
        <form onSubmit={submit} className="border-2 border-border bg-panel p-5 sm:p-7">
          {sent ? (
            <div className="grid min-h-[360px] place-items-center text-center">
              <div>
                <span className="mx-auto grid size-12 place-items-center border-2 border-success/40 bg-success/10 text-success">
                  <Check className="size-6" />
                </span>
                <h3 className="mt-5 text-xl font-bold">Message prepared.</h3>
                <p className="mt-2 text-sm text-muted-foreground">Your email client should open now.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <Field label="NAME">
                <Input
                  name="name"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="Your name"
                  className="h-11 rounded-none border-2 border-border bg-background"
                />
              </Field>
              <Field label="EMAIL">
                <Input
                  name="email"
                  type="email"
                  required
                  maxLength={255}
                  placeholder="you@company.com"
                  className="h-11 rounded-none border-2 border-border bg-background"
                />
              </Field>
              <Field label="MESSAGE">
                <Textarea
                  name="message"
                  required
                  minLength={10}
                  maxLength={1000}
                  placeholder="Tell me about the problem you're solving…"
                  className="min-h-36 resize-none rounded-none border-2 border-border bg-background"
                />
              </Field>
              <Button
                type="submit"
                className="h-11 w-full rounded-none bg-signal font-mono text-xs text-signal-foreground hover:bg-signal/90 font-semibold"
              >
                <Send className="mr-2 size-4" /> Execute sendmail
              </Button>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block font-mono text-[10px] text-muted-foreground">{label}</span>
      {children}
    </label>
  )
}

function CommandBar({
  handle,
  history,
  command,
  setCommand,
  runCommand,
  inputRef,
}: {
  handle: string
  history: string[]
  command: string
  setCommand: (value: string) => void
  runCommand: (command: string) => void
  inputRef: React.RefObject<HTMLInputElement | null>
}) {
  return (
    <div className="border-t-2 border-border bg-background p-3 sm:p-4">
      <div className="mb-2 hidden font-mono text-[10px] leading-5 text-muted-foreground sm:block">
        {history.slice(-2).map((line, index) => (
          <div key={`${line}-${index}`}>{line}</div>
        ))}
      </div>
      <div className="flex items-center gap-2 font-mono text-xs">
        <span className="shrink-0 text-signal font-semibold">{handle} $</span>
        <input
          ref={inputRef}
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          onKeyDown={(e: KeyboardEvent<HTMLInputElement>) =>
            e.key === 'Enter' && runCommand(command)
          }
          placeholder="type 'help' and press enter"
          aria-label="Terminal command"
          className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground/60"
        />
        <span className="terminal-cursor h-4 w-1.5 bg-signal" />
      </div>
    </div>
  )
}

function CommandPalette({
  open,
  setOpen,
  runCommand,
}: {
  open: boolean
  setOpen: (open: boolean) => void
  runCommand: (command: string) => void
}) {
  const [query, setQuery] = useState('')
  const commands = useMemo(
    () =>
      [
        ['cat bio', 'Open system overview', Code2],
        ['ls projects', 'Browse selected work', BriefcaseBusiness],
        ['cat experience', 'Read career log', MonitorCog],
        ['skills', 'View capability matrix', Sparkles],
        ['contact', 'Open a direct channel', Send],
        ['theme', 'Cycle accent color', Palette],
        ['light', 'Switch to light mode', Sun],
        ['dark', 'Switch to dark mode', Moon],
      ] as const,
    [],
  )
  const visible = commands.filter(([name, desc]) =>
    `${name} ${desc}`.toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="top-[20%] translate-y-0 gap-0 rounded-none border-2 border-border bg-popover p-0 sm:max-w-xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Command palette</DialogTitle>
          <DialogDescription>Choose a command to run.</DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-3 border-b-2 border-border px-4">
          <Command className="size-4 text-signal shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && visible[0]) runCommand(visible[0][0])
            }}
            placeholder="Type a command…"
            className="h-14 flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="max-h-80 p-2 overflow-y-auto">
          {visible.map(([name, desc, Icon]) => (
            <button
              key={name}
              onClick={() => runCommand(name)}
              className="flex w-full items-center gap-3 px-3 py-3 text-left hover:bg-accent focus:bg-accent transition-colors"
            >
              <Icon className="size-4 text-muted-foreground" />
              <span className="font-mono text-xs text-foreground font-semibold">{name}</span>
              <span className="ml-auto text-xs text-muted-foreground">{desc}</span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: ProjectDoc | null
  onClose: () => void
}) {
  const imageUrl = project ? getProjectImageUrl(project) : undefined
  const stack = project ? getProjectStack(project) : []
  const year = project ? formatYear(project.startDate) : ''
  const kicker = project ? [project.status, year].filter(Boolean).join(' · ') : ''

  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-none border-2 border-border bg-background p-0 sm:max-w-3xl">
        {project && (
          <>
            <DialogHeader className="border-b-2 border-border p-6">
              {kicker && (
                <p className="font-mono text-[10px] uppercase text-signal font-semibold">
                  {kicker}
                </p>
              )}
              <DialogTitle className="text-2xl mt-1">{project.title}</DialogTitle>
              {project.description && (
                <DialogDescription className="max-w-xl leading-6 mt-2">
                  {project.description}
                </DialogDescription>
              )}
            </DialogHeader>
            {imageUrl && (
              <div className="border-b-2 border-border bg-panel p-3">
                <img
                  src={imageUrl}
                  alt={`${project.title} website screenshot`}
                  className="aspect-[16/8] w-full object-cover object-top border-2 border-border"
                />
              </div>
            )}
            <div className="p-6">
              {stack.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {stack.map((tech) => (
                    <span
                      key={tech}
                      className="border-2 border-border bg-panel px-2 py-1 font-mono text-[10px] text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <Button
                      asChild
                      className="rounded-none bg-signal text-signal-foreground hover:bg-signal/90 font-mono text-xs font-semibold"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noreferrer">
                        <Github className="mr-2 size-4" /> View source
                      </a>
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button asChild variant="outline" className="rounded-none font-mono text-xs">
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        Visit live <ArrowUpRight className="ml-1 size-4" />
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
