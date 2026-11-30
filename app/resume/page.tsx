import { Download } from 'lucide-react';
import { Roboto, Source_Sans_3 } from 'next/font/google';

import { genPageMetadata } from 'app/seo';

import siteMetadata from '@/data/siteMetadata';
import { resume, resumeFile } from '@/data/resumeData';
import { Link } from '@/components/ui';
import PrintResume from '@/components/resume/PrintResume';

// Fonts for the print layout only: self-hosted and loaded with this route.
const FONT_ROBOTO = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  display: 'swap',
  variable: '--font-roboto',
});

const FONT_SOURCE = Source_Sans_3({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-source-sans',
});

export const metadata = genPageMetadata({
  title: 'Résumé',
  description: `Résumé of ${resume.name}: software engineer at Amazon in Bengaluru. Read it here or download the PDF.`,
});

const SectionHeading = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
    {children}
  </h2>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="mt-3 space-y-2.5 text-[0.9375rem] leading-relaxed">
    {items.map((b) => (
      <li
        key={b}
        className="before:bg-accent relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-3"
      >
        {b}
      </li>
    ))}
  </ul>
);

export default function ResumePage() {
  const links = [
    { label: 'pavitra.dev', href: siteMetadata.siteUrl },
    { label: 'GitHub', href: siteMetadata.github },
    { label: 'LinkedIn', href: siteMetadata.linkedin },
    { label: siteMetadata.email, href: `mailto:${siteMetadata.email}` },
  ];

  return (
    <>
      <div className="resume print:hidden">
        <header className="max-w-3xl">
          <h1 className="font-display text-5xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl md:text-7xl">
            {resume.name}
          </h1>
          <p className="text-muted mt-4 text-lg">
            {resume.headline}, {resume.location}
          </p>
          <ul className="text-muted mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {links.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="link-draw hover:text-ink py-1">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 print:hidden">
            <a
              href={resumeFile}
              download
              className="bg-ink text-paper inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-[transform,opacity] duration-150 hover:opacity-85 active:translate-y-px"
            >
              <span data-umami-event="resume-download">Download PDF</span>
              <Download size={16} strokeWidth={1.75} aria-hidden />
            </a>
            <span className="text-muted text-sm">Two pages, ready to print or attach.</span>
          </div>
          <p className="font-display text-muted mt-10 text-xl leading-snug italic">“{resume.quote}”</p>
        </header>

        <section aria-labelledby="summary" className="mt-16 md:mt-20">
          <SectionHeading id="summary">Summary</SectionHeading>
          <p className="mt-5 max-w-3xl leading-relaxed">{resume.summary}</p>
        </section>

        <section aria-labelledby="experience" className="mt-16 md:mt-20">
          <SectionHeading id="experience">Work experience</SectionHeading>
          <div className="border-rule divide-rule mt-6 divide-y border-y">
            {resume.experience.map((job) => (
              <article key={job.org} className="grid grid-cols-1 gap-3 py-8 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <h3 className="font-display text-2xl leading-snug font-medium tracking-tight">{job.org}</h3>
                  <p className="text-muted mt-1 text-sm">{job.location}</p>
                </div>
                <div className="space-y-10 md:col-span-9">
                  {job.roles.map((role) => (
                    <div key={`${job.org}-${role.team}`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h4 className="font-medium">
                          {role.title}
                          {role.team && <span className="text-muted font-normal">, {role.team}</span>}
                        </h4>
                        {role.date && <p className="text-muted text-sm">{role.date}</p>}
                      </div>
                      {role.teamNote && <p className="text-muted mt-0.5 text-sm">{role.teamNote}</p>}
                      <Bullets items={role.bullets} />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="skills" className="mt-16 md:mt-20">
          <SectionHeading id="skills">Skills</SectionHeading>
          <dl className="border-rule divide-rule mt-6 divide-y border-y">
            {resume.skills.map((s) => (
              <div key={s.label} className="grid grid-cols-1 gap-1 py-4 md:grid-cols-12 md:gap-8">
                <dt className="font-medium md:col-span-3">{s.label}</dt>
                <dd className="text-muted md:col-span-9">{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="projects" className="mt-16 md:mt-20">
          <SectionHeading id="projects">Projects</SectionHeading>
          <div className="border-rule divide-rule mt-6 divide-y border-y">
            {resume.projects.map((p) => (
              <article key={p.name} className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <h3 className="font-display text-2xl font-medium tracking-tight">{p.name}</h3>
                  <p className="text-muted mt-1 text-sm">
                    {p.kind}, {p.date}
                  </p>
                </div>
                <div className="md:col-span-9">
                  <p className="leading-relaxed">{p.summary}</p>
                  <Link href={p.href} className="link-draw mt-2 inline-block py-1 text-sm font-medium print:hidden">
                    {p.linkLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="education" className="mt-16 md:mt-20">
          <SectionHeading id="education">Education</SectionHeading>
          <div className="border-rule divide-rule mt-6 divide-y border-y">
            {resume.education.map((e) => (
              <article key={e.school} className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <p className="text-muted text-sm">{e.date}</p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl leading-snug font-medium tracking-tight">
                    {e.school}
                    {e.detail && <span className="text-muted text-lg font-normal"> ({e.detail})</span>}
                  </h3>
                  <p className="mt-1">{e.credential}</p>
                  <p className="text-muted mt-0.5 text-sm">{e.location}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="leadership" className="mt-16 md:mt-20">
          <SectionHeading id="leadership">Achievements and leadership</SectionHeading>
          <div className="border-rule divide-rule mt-6 divide-y border-y">
            {resume.activities.map((a) => (
              <article key={a.org} className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <p className="text-muted text-sm">{a.date}</p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-display text-2xl leading-snug font-medium tracking-tight">{a.org}</h3>
                  <p className="text-muted mt-0.5 text-sm">
                    {a.role}, {a.location}
                  </p>
                  <Bullets items={a.bullets} />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
      <PrintResume fontClassName={`${FONT_ROBOTO.variable} ${FONT_SOURCE.variable}`} />
    </>
  );
}
