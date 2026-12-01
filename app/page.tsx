'use client';

import React, { useState } from 'react';

type ProjectItem = {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  stack: string[];
  status: string;
};

const PROJECTS: ProjectItem[] = [
  {
    id: 'aura',
    tag: 'E-Commerce & PWA',
    title: 'AURA Storefront',
    subtitle: 'Engineered apparel, structured outerwear & footwear',
    description:
      'Modern dark-mode commerce experience built with Next.js and Tailwind CSS, complete with manifest configuration, mobile homescreen support, and fast Vercel deployment.',
    stack: ['Next.js', 'Tailwind CSS', 'PWA Manifest', 'Vercel'],
    status: 'Live Deployed',
  },
  {
    id: 'studio-ui',
    tag: 'Design & Frontend',
    title: 'Flowix Design System',
    subtitle: 'High-contrast dark interfaces & responsive layouts',
    description:
      'Reusable UI tokens, crisp typography, card grids, and mobile-first interactions crafted for speed and visual clarity across screens.',
    stack: ['React', 'TypeScript', 'UI Architecture', 'Responsive Grid'],
    status: 'Active Build',
  },
  {
    id: 'launch-pipeline',
    tag: 'Shipping & Ops',
    title: 'Rapid Web Launch Pipeline',
    subtitle: 'From raw idea to production URL without friction',
    description:
      'Streamlined workflow connecting code commits, build checks, metadata/SEO setup, and instant preview deployments so ideas reach users quickly.',
    stack: ['GitHub', 'Vercel CI/CD', 'SEO & Metadata', 'Performance'],
    status: 'Production Ready',
  },
];

const CAPABILITIES = [
  {
    number: '01',
    title: 'Websites & Web Apps',
    desc: 'Fast, responsive landing pages, brand sites, and web apps engineered with modern React and Next.js patterns.',
  },
  {
    number: '02',
    title: 'Storefronts & Product UI',
    desc: 'Clean product showcases, dark-mode interfaces, intuitive navigation, and conversion-focused layouts.',
  },
  {
    number: '03',
    title: 'Brand & Visual Identity',
    desc: 'Cohesive color palettes, typography hierarchy, app icons, and unmistakable brand presentation.',
  },
  {
    number: '04',
    title: 'Deployment & Optimization',
    desc: 'Clean Git workflows, Vercel builds, mobile readiness, metadata tags, and smooth iteration.',
  },
];

const PROCESS_STEPS = [
  {
    step: 'Step 01',
    title: 'Concept & Structure',
    detail: 'Define what Flowix is building, who it is for, and the exact sections needed.',
  },
  {
    step: 'Step 02',
    title: 'Interface & Styling',
    detail: 'Craft dark aesthetic surfaces, sharp contrast, spacing, and mobile-friendly layouts.',
  },
  {
    step: 'Step 03',
    title: 'Code & Polish',
    detail: 'Assemble clean components, fix build issues fast, and refine every interactive detail.',
  },
  {
    step: 'Step 04',
    title: 'Deploy & Scale',
    detail: 'Push to GitHub, ship live on Vercel, and keep adding features step by step.',
  },
];

export default function FlowixHomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [projectType, setProjectType] = useState('Website & Brand UI');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const categories = ['All', 'E-Commerce & PWA', 'Design & Frontend', 'Shipping & Ops'];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((item) => item.tag === selectedCategory);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !brief.trim()) return;
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-amber-300/20 selection:text-amber-200">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute top-1/3 right-0 h-72 w-72 rounded-full bg-teal-400/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-300/40 bg-zinc-900 text-base font-bold tracking-wider text-amber-200">
              F
            </span>
            <div>
              <span className="block text-base font-semibold tracking-tight text-white">
                FLOWIX
              </span>
              <span className="block text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                Digital Studio
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm text-zinc-300 md:flex">
            <a href="#work" className="transition hover:text-white">
              Work
            </a>
            <a href="#capabilities" className="transition hover:text-white">
              Capabilities
            </a>
            <a href="#process" className="transition hover:text-white">
              Process
            </a>
            <a href="#contact" className="transition hover:text-white">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-xl bg-amber-200 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-amber-100 sm:text-sm"
          >
            Start a Project
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <section className="py-16 sm:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 text-xs text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Flowix Studio • Web, UI & Product Systems</span>
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
            Sharp digital products &{' '}
            <span className="bg-gradient-to-r from-amber-200 via-amber-100 to-teal-300 bg-clip-text text-transparent">
              modern web experiences
            </span>{' '}
            built to ship.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Flowix crafts clean websites, storefronts, and digital interfaces with strong visual
            identity, responsive layout discipline, and fast production deployment. From concept
            and styling to live release—everything in one focused workflow.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#work"
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              Explore Work
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-zinc-700 bg-zinc-900/80 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:border-zinc-500 hover:bg-zinc-800"
            >
              Build With Flowix
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 border-t border-zinc-800/80 pt-8 sm:grid-cols-4">
            <div>
              <p className="text-2xl font-bold text-white sm:text-3xl">100%</p>
              <p className="mt-1 text-xs text-zinc-400 sm:text-sm">Responsive Mobile-First UI</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-amber-200 sm:text-3xl">Next.js</p>
              <p className="mt-1 text-xs text-zinc-400 sm:text-sm">Modern React Architecture</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-teal-300 sm:text-3xl">Fast CI/CD</p>
              <p className="mt-1 text-xs text-zinc-400 sm:text-sm">GitHub to Vercel Shipping</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white sm:text-3xl">End-to-End</p>
              <p className="mt-1 text-xs text-zinc-400 sm:text-sm">Concept, UI, Code & Launch</p>
            </div>
          </div>
        </section>

        <section id="work" className="border-t border-zinc-800/80 py-16 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                Selected Work
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Projects & Systems
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'bg-amber-200 text-zinc-950'
                        : 'border border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 transition hover:border-zinc-700 hover:bg-zinc-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-zinc-800 px-2.5 py-1 text-[11px] font-medium text-amber-200">
                      {project.tag}
                    </span>
                    <span className="text-xs text-emerald-400">{project.status}</span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-1 text-xs font-medium text-zinc-400">{project.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="capabilities" className="border-t border-zinc-800/80 py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
              Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Everything needed to take an idea live.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Focused execution across visual design, frontend engineering, and deployment so your
              brand looks intentional on every screen.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.number}
                className="rounded-2xl border border-zinc-800/90 bg-zinc-900/40 p-6"
              >
                <span className="text-xs font-mono font-semibold text-amber-200">
                  {cap.number}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{cap.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="process" className="border-t border-zinc-800/80 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
            How We Work
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Clear, practical workflow.
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5"
              >
                <p className="text-xs font-semibold text-teal-300">{item.step}</p>
                <h3 className="mt-2 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="border-t border-zinc-800/80 py-16 sm:py-20">
          <div className="grid gap-10 rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                Start With Flowix
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Have a brand, store, or product in mind?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Share what you want to build—a storefront, portfolio, web app, or custom UI—and
                turn the concept into a live build.
              </p>

              <div className="mt-8 space-y-3 text-sm text-zinc-300">
                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-4">
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Studio Focus</p>
                  <p className="mt-1 font-medium text-white">
                    Modern Web Applications, Storefronts & Brand UI
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-4">
                  <p className="text-xs uppercase tracking-wider text-zinc-500">Delivery Stack</p>
                  <p className="mt-1 font-medium text-zinc-200">
                    Next.js • React • Tailwind CSS • GitHub • Vercel
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300">Your Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-amber-300"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Email or Handle
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-amber-300"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300">Project Type</label>
                  <select
                    value={projectType}
                    onChange={(e) => {
                      setProjectType(e.target.value);
                      setSubmitted(false);
                    }}
                    className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-300"
                  >
                    <option value="Website & Brand UI">Website & Brand UI</option>
                    <option value="E-Commerce Storefront">E-Commerce Storefront</option>
                    <option value="Web App / Prototype">Web App / Prototype</option>
                    <option value="Redesign & Deployment">Redesign & Deployment</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300">Project Details *</label>
                <textarea
                  required
                  rows={4}
                  value={brief}
                  onChange={(e) => {
                    setBrief(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Tell Flowix what you want to build, key features, and your goals..."
                  className="mt-1.5 w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-amber-300"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-amber-200 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-amber-100"
              >
                Send Project Brief
              </button>

              {submitted && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/40 p-3.5 text-xs leading-relaxed text-emerald-200 sm:text-sm">
                  Brief ready for <strong>{name}</strong> ({projectType})
                  {contact ? ` • ${contact}` : ''}: &ldquo;{brief}&rdquo;
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-zinc-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-400 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} FLOWIX Studio. All rights reserved.</p>
          <p>Built with Next.js & Tailwind CSS • Deployed on Vercel</p>
        </div>
      </footer>
    </div>
  );
}
