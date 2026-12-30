import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowUpRight,
  Download,
  Terminal,
  MapPin,
  GraduationCap,
  Award,
  Sparkles,
} from 'lucide-react';
import { SITE_META, VERIFIED_CODING_STATS } from '../../data/profile';
import { GitHubIcon, LinkedInIcon, LeetCodeIcon, GfgIcon } from '../ui/Icons';

const HERO_PREVIEWS = [
  {
    slug: 'skillbridge-ai',
    title: 'SkillBridge AI',
    meta: 'MERN · OpenRouter LLM · Levenshtein Match',
    src: '/images/skillbridge-landing.png',
    badge: 'Flagship 01',
    badgeClass: 'text-indigo-300 border-indigo-400/35 bg-indigo-500/20',
  },
  {
    slug: 'resqroute',
    title: 'ResQRoute',
    meta: 'C++17 · Dijkstra / A* · 71.6k OSM Nodes',
    src: '/images/resqroute-overview.png',
    badge: 'Flagship 02',
    badgeClass: 'text-sky-300 border-sky-400/35 bg-sky-500/20',
  },
  {
    slug: 'heartify',
    title: 'Heartify',
    meta: 'Flask · 21-Feature ML · Team Project',
    src: '/images/heartify-home.png',
    badge: 'Featured App',
    badgeClass: 'text-emerald-300 border-emerald-400/35 bg-emerald-500/20',
  },
];

export function HeroSection() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border)] pt-12 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Atmospheric animated lighting + precision grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-tech-grid mask-radial-fade opacity-90"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 32, 0], y: [0, -18, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-44 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full blur-[125px]"
        style={{ background: 'radial-gradient(circle, var(--glow-a) 0%, var(--glow-b) 45%, transparent 72%)' }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -24, 0], y: [0, 14, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-48 -right-32 h-[340px] w-[340px] rounded-full bg-indigo-500/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
          {/* Left column: Identity & CTAs */}
          <div>
            {/* Availability pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[var(--text-primary)]">{SITE_META.statusLabel}</span>
              <span className="hidden text-[var(--text-muted)] sm:inline">· SDE-1 / Backend ’27</span>
            </motion.div>

            {/* Primary headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.7rem] lg:leading-[1.07]"
            >
              {SITE_META.headline}
              <span className="mt-2 block text-gradient-accent">
                Building software. Solving problems.
              </span>
              <span className="mt-1.5 block text-2xl font-normal tracking-tight text-[var(--text-secondary)] sm:text-3xl lg:text-[2.1rem]">
                Exploring what’s next.
              </span>
            </motion.h1>

            {/* Supporting introduction */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]"
            >
              {SITE_META.intro}
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-5.5 py-3 text-sm font-semibold text-white shadow-[0_12px_34px_-10px_rgba(99,102,241,0.72)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(99,102,241,0.85)]"
              >
                Explore Case Studies
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href={SITE_META.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <Download className="h-4 w-4 text-[var(--accent)]" />
                Download Resume
              </a>
            </motion.div>

            {/* Social profiles */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              <span className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Profiles
              </span>
              <span className="h-px w-4 bg-[var(--border-strong)]" />
              {[
                { label: 'GitHub', href: SITE_META.social.github, Icon: GitHubIcon },
                { label: 'LinkedIn', href: SITE_META.social.linkedin, Icon: LinkedInIcon },
                { label: 'LeetCode', href: SITE_META.social.leetcode, Icon: LeetCodeIcon },
                { label: 'GeeksforGeeks', href: SITE_META.social.gfg, Icon: GfgIcon },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right column: Portrait + Engineering Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="surface-panel rounded-2xl p-5 sm:p-6"
          >
            {/* Portrait header */}
            <div className="mb-4 flex items-center gap-4 border-b border-[var(--border)] pb-4">
              <div className="relative shrink-0">
                <div className="h-20 w-20 overflow-hidden rounded-2xl border border-indigo-400/35 bg-[var(--bg)] shadow-[0_0_28px_-6px_rgba(99,102,241,0.55)] ring-2 ring-indigo-500/20 sm:h-24 sm:w-24">
                  <img
                    src={SITE_META.avatarUrl}
                    alt="Portrait of Saurabh Singh, Software Engineer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <span
                  title="Open to Opportunities"
                  className="absolute -bottom-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border-2 border-[var(--bg-elevated)] bg-emerald-500"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[var(--emerald-soft)] px-2 py-0.5 font-mono-tabular text-[10px] font-medium text-[var(--emerald)]">
                    <Sparkles className="h-2.5 w-2.5" />
                    B.E. CSE ’27
                  </span>
                </div>
                <h2 className="mt-1.5 truncate text-lg font-semibold text-[var(--text-primary)]">
                  {SITE_META.name}
                </h2>
                <p className="text-xs leading-snug text-[var(--text-secondary)]">
                  Backend Developer · C++ · Applied AI
                </p>
                <div className="mt-1.5 flex items-center gap-1.5 font-mono-tabular text-[10.5px] text-[var(--text-muted)]">
                  <Terminal className="h-3 w-3 text-[var(--accent)]" />
                  <span>saurabh@portfolio:~</span>
                </div>
              </div>
            </div>

            <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 font-mono-tabular text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
              <code>
                <span className="text-[var(--text-muted)]">{'// engineer.config.ts'}</span>
                {'\n'}
                <span className="text-indigo-600 dark:text-indigo-400">const</span> engineer = {'{'}
                {'\n'}
                {'  '}focus: [<span className="text-sky-700 dark:text-sky-400">'Backend'</span>, <span className="text-sky-700 dark:text-sky-400">'C++'</span>, <span className="text-sky-700 dark:text-sky-400">'Applied AI'</span>],{'\n'}
                {'  '}cgpa: <span className="text-amber-700 dark:text-amber-400">8.83</span>,{'\n'}
                {'  '}flagships: [<span className="text-emerald-700 dark:text-emerald-400">'SkillBridge AI'</span>, <span className="text-emerald-700 dark:text-emerald-400">'ResQRoute'</span>],{'\n'}
                {'  '}win: <span className="text-emerald-700 dark:text-emerald-400">'CodeWars 3.0'</span>,{'\n'}
                {'}'};
              </code>
            </pre>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Verified DSA
                </p>
                <p className="mt-1 font-mono-tabular text-xl font-semibold text-[var(--text-primary)]">
                  {VERIFIED_CODING_STATS.leetcode.totalSolved + VERIFIED_CODING_STATS.gfg.totalSolved}
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">LC 238 · GFG 153</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
                <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  ResQRoute Graph
                </p>
                <p className="mt-1 font-mono-tabular text-xl font-semibold text-[var(--text-primary)]">
                  71.6k
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">nodes · 15.01 ms</p>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-3.5 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Chitkara University, Himachal Pradesh</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-3.5 w-3.5 text-amber-400" />
                <span>Winner — CodeWars 3.0 (Coding Ninjas)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-sky-400" />
                <span>Open to remote & on-site roles across India</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Live 3-up Selected Builds Screenshot Preview Strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.36 }}
          className="mt-14 sm:mt-16"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono-tabular text-[10.5px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Real App Snapshots · Click to Inspect Case Study & Diagrams
            </span>
            <button
              type="button"
              onClick={scrollToProjects}
              className="hidden items-center gap-1 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--accent)] sm:inline-flex"
            >
              All 5 Projects <ArrowDownRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {HERO_PREVIEWS.map((item) => (
              <Link
                key={item.slug}
                to={`/projects/${item.slug}`}
                className="group surface-panel overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#07090F]">
                  <img
                    src={item.src}
                    alt={`${item.title} screenshot preview`}
                    className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span
                    className={`absolute left-3 top-3 rounded-full border px-2.5 py-0.5 font-mono-tabular text-[10px] font-medium backdrop-blur-md ${item.badgeClass}`}
                  >
                    {item.badge}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      {item.title}
                    </p>
                    <p className="font-mono-tabular text-[10.5px] text-[var(--text-muted)]">
                      {item.meta}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
