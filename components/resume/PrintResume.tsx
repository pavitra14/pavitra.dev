import { resume, printOnly } from '@/data/resumeData';

import './print-resume.css';

const icons = {
  phone:
    'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z',
  mail: 'M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5z',
  web: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 9h-3a15.6 15.6 0 0 0-1.4-6A8 8 0 0 1 18.9 11zM12 4c.9 1.2 1.6 3.3 1.9 7h-3.8C10.4 7.3 11.1 5.2 12 4zM4.3 13h3a15.6 15.6 0 0 0 1.4 6A8 8 0 0 1 4.3 13zm3-2h-3a8 8 0 0 1 4.4-6 15.6 15.6 0 0 0-1.4 6zM12 20c-.9-1.2-1.6-3.3-1.9-7h3.8c-.3 3.7-1 5.8-1.9 7zm2.5-1a15.6 15.6 0 0 0 1.4-6h3a8 8 0 0 1-4.4 6z',
  github:
    'M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.55v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .5z',
  linkedin:
    'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
};

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

const PageFooter = ({ date, page }: { date: string; page: number }) => (
  <footer>
    <span>{date}</span>
    <span className="mid">
      <b>Pavitra Behre</b> · Résumé
    </span>
    <span>{page}</span>
  </footer>
);

/**
 * Print-only copy of the résumé. It reproduces the two-page A4 PDF exactly, so
 * Print or Save as PDF from the browser gives the same document as the download.
 * Hidden on screen; the editorial page is hidden in print.
 */
export default function PrintResume({ fontClassName }: { fontClassName: string }) {
  const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const [amazon, cisco] = resume.experience;

  return (
    <div className={`print-resume ${fontClassName}`} aria-hidden="true">
      {/* PAGE 1 */}
      <section className="page">
        <header>
          <div className="name">
            <span className="first">Pavitra</span> <span className="last">Behre</span>
          </div>
          <div className="title">
            Computer Science <span className="dot">·</span> Software Engineer
          </div>
          <div className="where">{resume.location}</div>
          <div className="contact">
            <span>
              <Icon d={icons.phone} />
              {printOnly.phone}
            </span>
            <span className="sep">|</span>
            <span>
              <Icon d={icons.mail} />
              {/* Stored reversed and flipped back by CSS, so the HTML never holds a readable address for scrapers. */}
              <span style={{ unicodeBidi: 'bidi-override', direction: 'rtl' }}>
                {[...printOnly.email].reverse().join('')}
              </span>
            </span>
            <span className="sep">|</span>
            <span>
              <Icon d={icons.web} />
              pavitra.dev
            </span>
            <span className="sep">|</span>
            <span>
              <Icon d={icons.github} />
              pavitra14
            </span>
            <span className="sep">|</span>
            <span>
              <Icon d={icons.linkedin} />
              pavitrabehre
            </span>
          </div>
          <div className="quote">“{resume.quote}”</div>
        </header>

        <h2>Summary</h2>
        <p className="summary">{resume.summary}</p>

        <h2>Work Experience</h2>

        {[amazon, cisco].map((job) => (
          <div className="entry" key={job.org}>
            <div className="row">
              <span className="org">{job.org}</span>
              <span className="loc">{job.location}</span>
            </div>
            {job.roles.map((role, i) => (
              <div key={`${job.org}-${role.team}`}>
                <div className="sub row" style={i > 0 ? { marginTop: 7 } : undefined}>
                  <span className="role">
                    {role.title} · <span className="team">{role.team}</span>
                    {role.teamNote && (
                      <>
                        {' '}
                        <span className="team">
                          <i>({role.teamNote})</i>
                        </span>
                      </>
                    )}
                  </span>
                  <span className="date">{role.date ?? ''}</span>
                </div>
                <ul>
                  {role.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}

        <PageFooter date={date} page={1} />
      </section>

      {/* PAGE 2 */}
      <section className="page">
        <h2 style={{ marginTop: 0 }}>Skills</h2>
        <dl className="skills" style={{ margin: 0 }}>
          {resume.skills.map((s) => (
            <div key={s.label} style={{ display: 'contents' }}>
              <dt>{s.label === 'Platforms and Tools' ? 'Platforms/Tools' : s.label}</dt>
              <dd>{s.items}</dd>
            </div>
          ))}
        </dl>

        <h2>Projects</h2>
        {resume.projects.map((p, i) => (
          <div className="entry" key={p.name}>
            <div className="row">
              <span className="org">{p.name}</span>
              <span className="loc">{printOnly.projects[i].loc}</span>
            </div>
            <div className="sub row">
              <span className="role">{printOnly.projects[i].kind}</span>
              <span className="date">{p.date}</span>
            </div>
            <ul>
              <li>{p.summary}</li>
            </ul>
          </div>
        ))}

        <h2>Education</h2>
        <div className="edu">
          {resume.education.map((e, i) => (
            <div key={e.school}>
              <div className="row">
                <span className="org">
                  {e.school}
                  {e.detail && (
                    <>
                      {' '}
                      (<em>{e.detail}</em>)
                    </>
                  )}
                </span>
                <span className="loc">{printOnly.educationLocation}</span>
              </div>
              <div className="row sub" style={i === 0 ? { marginBottom: 12 } : undefined}>
                <span className="role">{e.credential}</span>
                <span className="date">{e.date}</span>
              </div>
            </div>
          ))}
        </div>

        <h2>Achievements and Leadership</h2>
        {resume.activities.map((a) => (
          <div className="entry" key={a.org}>
            <div className="row">
              <span className="org">{a.org}</span>
              <span className="loc">{a.location}</span>
            </div>
            <div className="sub row">
              <span className="role">{a.role}</span>
              <span className="date">{a.date}</span>
            </div>
            <ul>
              {a.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}

        <PageFooter date={date} page={2} />
      </section>
    </div>
  );
}
