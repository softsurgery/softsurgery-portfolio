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
import { UserProfile, Media } from '@/payload-types'

type View = 'overview' | 'projects' | 'experience' | 'skills' | 'contact'
type Theme = 'cyan' | 'matrix' | 'amber' | 'monokai' | 'slate'

type Project = {
  id: string
  name: string
  kicker: string
  description: string
  stack: string[]
  github: string
  live?: string
  image?: string
  featured?: boolean
}

const fallbackProjects: Project[] = [
  {
    id: 'oconus',
    name: 'OCONUS FLC',
    kicker: 'Government logistics · 2025',
    description:
      'A mission-ready infrastructure logistics portal engineered for clarity, compliance, and dependable field operations.',
    stack: ['Next.js', 'Payload CMS', 'Tailwind CSS'],
    github: 'https://github.com/softsurgery/oconus',
    live: 'https://www.oconusflc.com/',
    image: '/oconus-preview.png',
    featured: true,
  },
  {
    id: 'instanct',
    name: 'Instanct',
    kicker: 'Real-time platform · 2024',
    description:
      'An event networking ecosystem connecting people across web and mobile in real time.',
    stack: ['Next.js', 'React Native', 'Expo', 'NestJS'],
    github: 'https://github.com/softsurgery/instanct-mobile-app',
  },
  {
    id: 'llmresume',
    name: 'llmresume',
    kicker: 'Open source · AI tooling',
    description:
      'CV generation and schema validation compatible with RenderCV and local language models.',
    stack: ['Python', 'Ollama', 'RenderCV'],
    github: 'https://github.com/softsurgery/llmresume',
  },
  {
    id: 'cashier',
    name: 'Cashier',
    kicker: 'Desktop product · POS',
    description:
      'A lightweight point-of-sale and management system built for restaurants and cafés.',
    stack: ['Electron', 'Angular', 'SQLite'],
    github: 'https://github.com/softsurgery/cashier',
  },
]

const fallbackExperience = [
  {
    hash: 'c7a1f2e',
    date: '2025 — 2026',
    role: 'Software Engineer',
    company: 'Wisevision AI Technologies',
    location: 'Remote',
    details:
      'Built retail surveillance systems, Elasticsearch and NVIDIA Metropolis integrations, and interfaces for AI agents.',
  },
  {
    hash: '91db84a',
    date: '2023 — PRESENT',
    role: 'Junior Software Developer & Intern Coordinator',
    company: 'Zedney Creative',
    location: 'Bizerte, Tunisia',
    details:
      'Shipped tender, invoicing, survey, and recruitment platforms while mentoring the next cohort of developers.',
  },
  {
    hash: '4e630bd',
    date: '2022 — 2023',
    role: 'Software Developer Intern',
    company: 'Zedney Creative',
    location: 'Bizerte, Tunisia',
    details:
      'Developed a tutoring platform and a full-stack invoicing system across React, Spring Boot, Django, and PostgreSQL.',
  },
]

const skillsList = [
  ['Frontend', ['React', 'Next.js', 'Angular', 'React Native', 'Tailwind CSS', 'TypeScript']],
  ['Backend', ['NestJS', 'Spring Boot', 'Django', 'PostgreSQL', 'Payload CMS', 'Strapi']],
  ['AI / ML', ['NVIDIA Metropolis', 'Ollama', 'Local LLMs', 'Agent UI', 'Elasticsearch']],
  ['DevOps & Cloud', ['Docker', 'Linux', 'CI / CD', 'Cloud Architecture', 'Git']],
  ['Tools', ['Electron', 'Expo', 'SQLite', 'Figma', 'Postman']],
] as const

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

interface HomeProps {
  className?: string
  profile?: UserProfile
  pending?: boolean
}

export function Home({ className, profile, pending = false }: HomeProps) {
  const { theme: colorMode, setTheme: setColorMode, resolvedTheme } = useTheme()
  const [view, setView] = useState<View>('overview')
  const [theme, setTheme] = useState<Theme>('cyan')
  const [scanlines, setScanlines] = useState(true)
  const [sound, setSound] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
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
              HC
            </span>
            <span>
              <span className="block text-sm font-semibold leading-none">softsurgery</span>
              <span className="mt-1 block font-mono text-[10px] text-muted-foreground">
                SYSTEMS / PRODUCT / AI
              </span>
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
                <span className="text-signal">user@softsurgery</span>
                <span>:</span>
                <span>~/{view === 'overview' ? '' : view}</span>
                <span className="text-signal">$</span>
                <span>{navItems.find((item) => item.id === view)?.command}</span>
              </div>
              <div className="view-stage p-5 sm:p-8 lg:p-10" key={view}>
                {view === 'overview' && (
                  <Overview onNavigate={navigate} profile={profile} />
                )}
                {view === 'projects' && <Projects onSelect={setSelectedProject} />}
                {view === 'experience' && <Experience />}
                {view === 'skills' && <Skills />}
                {view === 'contact' && <Contact profile={profile} />}
              </div>
            </section>
          </div>
          <CommandBar
            history={history}
            command={command}
            setCommand={setCommand}
            runCommand={runCommand}
            inputRef={commandRef}
          />
          <footer className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-border bg-panel px-4 py-2 font-mono text-[10px] text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-success font-medium">
                <span className="size-1.5 rounded-full bg-success pulse-dot" /> AVAILABLE FOR HIRE
              </span>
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
}: {
  onNavigate: (view: View) => void
  profile?: UserProfile
}) {
  const avatarUrl = profile?.avatar ? ((profile.avatar as Media)?.url as string) : null
  const githubUrl = profile?.github || 'https://github.com/softsurgery'
  const linkedinUrl =
    profile?.linkedin || 'https://www.linkedin.com/in/houssem-eddine-chibouni-940a10230/'
  const twitterUrl = profile?.twitter || 'https://twitter.com'
  const email = (profile?.user as any)?.email || 'clangtutor@gmail.com'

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
            Houssem Eddine
            <br />
            <span className="text-muted-foreground">Chibouni.</span>
          </h1>
          <p className="mt-5 font-mono text-sm text-signal">
            <span className="typing-line">
              {profile?.progressiveText ||
                'Full Stack Developer · Code Architect · Digital Craftsman'}
            </span>
          </p>
          <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            The suitable <span className="text-foreground font-semibold">“IT Department”</span>{' '}
            for your next project. I design and engineer resilient products from first commit to
            production.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              onClick={() => onNavigate('projects')}
              className="h-11 rounded-none bg-signal px-5 font-mono text-xs text-signal-foreground hover:bg-signal/90 font-semibold"
            >
              Explore work <ArrowDownRight className="ml-1 size-4" />
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-none border-2 border-border bg-transparent px-5 font-mono text-xs hover:bg-accent"
            >
              <a href={`mailto:${email}`}>
                Start a conversation <Mail className="ml-1 size-4" />
              </a>
            </Button>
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
                alt="Houssem Eddine Chibouni avatar"
                className="h-full w-full object-cover"
              />
            </div>
          )}
          <pre className="mt-5 whitespace-pre-wrap font-mono text-xs leading-7 text-muted-foreground">
            <span className="text-signal">{'{'}</span>
            {`\n  `}
            <span className="text-code-key">"location"</span>:{' '}
            <span className="text-code-string">"Tunisia"</span>,{`\n  `}
            <span className="text-code-key">"experience"</span>:{' '}
            <span className="text-code-number">
              "{profile?.experienceYearsCount ? profile.experienceYearsCount : 6}+ years"
            </span>
            ,{`\n  `}
            <span className="text-code-key">"projects"</span>:{' '}
            <span className="text-code-number">
              {profile?.projectsCount ? profile.projectsCount : '25+'}
            </span>
            ,{`\n  `}
            <span className="text-code-key">"status"</span>:{' '}
            <span className="text-code-string">"available"</span>
            {`\n`}
            <span className="text-signal">{'}'}</span>
          </pre>
          <div className="mt-5 flex justify-center gap-2 border-t-2 border-border pt-4">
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
          </div>
        </div>
      </div>
      <div className="mt-14 grid border-y-2 border-border sm:grid-cols-3">
        {[
          [
            profile?.experienceYearsCount ? `${profile.experienceYearsCount}+` : '06+',
            'Years shipping',
          ],
          [profile?.projectsCount ? `${profile.projectsCount}+` : '25+', 'Projects completed'],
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

function Projects({ onSelect }: { onSelect: (project: Project) => void }) {
  return (
    <div className="mx-auto max-w-5xl">
      <SectionHead
        index="02"
        title="Selected projects"
        subtitle="Production systems, useful tools, and purposeful experiments."
      />
      <div className="grid gap-4 md:grid-cols-2">
        {fallbackProjects.map((project) => (
          <article
            key={project.id}
            className={cn(
              'project-card group relative overflow-hidden border-2 border-border bg-panel',
              project.featured && 'md:col-span-2 md:grid md:grid-cols-[1.1fr_.9fr]',
            )}
          >
            {project.image && (
              <div className="relative aspect-[16/9] overflow-hidden border-b-2 border-border md:aspect-auto md:border-b-0 md:border-r-2">
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.025]"
                />
                <div className="absolute inset-0 bg-image-shade" />
              </div>
            )}
            <div className="flex min-h-[260px] flex-col p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase text-signal font-semibold">
                    {project.kicker}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">{project.name}</h2>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  0{fallbackProjects.indexOf(project) + 1}
                </span>
              </div>
              <p className="mt-5 text-sm leading-6 text-muted-foreground font-sans">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border-2 border-border bg-background px-2 py-1 font-mono text-[10px] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex items-center gap-2 pt-7">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-none font-mono text-[11px]"
                  onClick={() => onSelect(project)}
                >
                  Inspect <ChevronRight className="ml-1 size-3.5" />
                </Button>
                <Button asChild variant="ghost" size="icon">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} on GitHub`}
                  >
                    <Github className="size-4" />
                  </a>
                </Button>
                {project.live && (
                  <Button asChild variant="ghost" size="icon">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${project.name}`}
                    >
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function Experience() {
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
      <div>
        {fallbackExperience.map((item, index) => (
          <article key={item.hash} className="grid grid-cols-[24px_1fr] gap-4">
            <div className="relative flex justify-center">
              <span className="relative z-10 mt-2 size-2.5 rounded-full border-2 border-signal bg-background" />
              {index < fallbackExperience.length - 1 && (
                <span className="absolute bottom-0 top-4 w-0.5 bg-border" />
              )}
            </div>
            <div className="pb-10">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                <span className="bg-signal/15 px-2 py-1 text-signal font-semibold">
                  {item.hash}
                </span>
                <span className="text-muted-foreground">{item.date}</span>
                <span className="text-muted-foreground">· {item.location}</span>
              </div>
              <h2 className="mt-4 text-xl font-bold">{item.role}</h2>
              <p className="mt-1 text-sm text-signal font-mono">@ {item.company}</p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground font-sans">
                {item.details}
              </p>
            </div>
          </article>
        ))}
      </div>
      <div className="grid gap-3 border-t-2 border-border pt-8 md:grid-cols-2">
        <Education
          title="Master's in Business Intelligence & Cloud Computing"
          meta="ISET Bizerte · 2025 — Present"
        />
        <Education
          title="Licentiate in CS — Software Engineering"
          meta="Université de Carthage · 2020 — 2023"
        />
        <Education title="Linux & Shell Scripting" meta="IBM Certification" />
        <Education
          title="AI Applications with Python & Flask"
          meta="IBM Certification · Google · Meta"
        />
      </div>
    </div>
  )
}

function Education({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="border-2 border-border bg-panel p-4">
      <p className="font-mono text-[10px] text-signal font-semibold">CERTIFIED_NODE</p>
      <h3 className="mt-2 text-sm font-semibold">{title}</h3>
      <p className="mt-2 text-xs text-muted-foreground">{meta}</p>
    </div>
  )
}

function Skills() {
  return (
    <div className="mx-auto max-w-5xl">
      <SectionHead
        index="04"
        title="Capability matrix"
        subtitle="A pragmatic toolkit for taking products from architecture to a dependable release."
      />
      <div className="grid gap-0.5 border-2 border-border bg-border md:grid-cols-2">
        {skillsList.map(([category, items], index) => (
          <div
            key={category}
            className={cn('bg-panel p-6', index === skillsList.length - 1 && 'md:col-span-2')}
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
                  key={skill}
                  className="group flex items-center gap-2 border-2 border-border bg-background px-3 py-2 text-xs text-muted-foreground transition hover:border-signal/50 hover:text-foreground font-mono"
                >
                  <span className="size-1 bg-signal opacity-60 transition group-hover:opacity-100" />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Contact({ profile }: { profile?: UserProfile }) {
  const [sent, setSent] = useState(false)
  const contactEmail = (profile?.user as any)?.email || 'clangtutor@gmail.com'
  const githubUrl = profile?.github || 'https://github.com/softsurgery'
  const linkedinUrl =
    profile?.linkedin || 'https://www.linkedin.com/in/houssem-eddine-chibouni-940a10230/'

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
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
          <p className="font-mono text-xs text-signal">softsurgery sendmail \</p>
          <p className="mt-2 break-all font-mono text-xs text-muted-foreground">
            --to {contactEmail}
          </p>
          <h2 className="mt-8 text-3xl font-bold">Let’s build something that holds up.</h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            Available for select freelance work, technical partnerships, and product engineering
            roles.
          </p>
          <div className="mt-8 flex gap-2">
            <Button asChild variant="outline" size="icon">
              <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="icon">
              <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin className="size-4" />
              </a>
            </Button>
          </div>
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
  history,
  command,
  setCommand,
  runCommand,
  inputRef,
}: {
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
        <span className="shrink-0 text-signal font-semibold">softsurgery $</span>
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
  project: Project | null
  onClose: () => void
}) {
  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-none border-2 border-border bg-background p-0 sm:max-w-3xl">
        {project && (
          <>
            <DialogHeader className="border-b-2 border-border p-6">
              <p className="font-mono text-[10px] uppercase text-signal font-semibold">
                {project.kicker}
              </p>
              <DialogTitle className="text-2xl mt-1">{project.name}</DialogTitle>
              <DialogDescription className="max-w-xl leading-6 mt-2">
                {project.description}
              </DialogDescription>
            </DialogHeader>
            {project.image && (
              <div className="border-b-2 border-border bg-panel p-3">
                <img
                  src={project.image}
                  alt={`${project.name} website screenshot`}
                  className="aspect-[16/8] w-full object-cover object-top border-2 border-border"
                />
              </div>
            )}
            <div className="p-6">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border-2 border-border bg-panel px-2 py-1 font-mono text-[10px] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  asChild
                  className="rounded-none bg-signal text-signal-foreground hover:bg-signal/90 font-mono text-xs font-semibold"
                >
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Github className="mr-2 size-4" /> View source
                  </a>
                </Button>
                {project.live && (
                  <Button asChild variant="outline" className="rounded-none font-mono text-xs">
                    <a href={project.live} target="_blank" rel="noreferrer">
                      Visit live <ArrowUpRight className="ml-1 size-4" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
