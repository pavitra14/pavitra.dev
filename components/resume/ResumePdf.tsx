import path from 'node:path';

import { hyphenateSync } from 'hyphen/en-us';
import { Document, Font, Page, Path, StyleSheet, Svg, Text, View } from '@react-pdf/renderer';

import { resume, printOnly } from '@/data/resumeData';

/**
 * The downloadable résumé PDF, drawn from data/resumeData.ts so the page, the print layout and the
 * PDF all come from one source. Mirrors the print layout: two A4 pages.
 * Sizes are in points (the CSS this mirrors uses pt, mm and px; 1px = 0.75pt).
 */

const fontsDir = (pkg: string) => path.join(process.cwd(), 'node_modules', '@fontsource', pkg, 'files');
const sans = (weight: number, style: 'normal' | 'italic') =>
  path.join(fontsDir('source-sans-3'), `source-sans-3-latin-${weight}-${style}.woff`);
const roboto = (weight: number) => path.join(fontsDir('roboto'), `roboto-latin-${weight}-normal.woff`);

Font.register({
  family: 'SourceSans',
  fonts: [
    { src: sans(300, 'normal'), fontWeight: 300 },
    { src: sans(400, 'normal'), fontWeight: 400 },
    { src: sans(400, 'italic'), fontWeight: 400, fontStyle: 'italic' },
    { src: sans(600, 'normal'), fontWeight: 600 },
    { src: sans(700, 'normal'), fontWeight: 700 },
    { src: sans(700, 'italic'), fontWeight: 700, fontStyle: 'italic' },
  ],
});

Font.register({
  family: 'Roboto',
  fonts: [
    { src: roboto(300), fontWeight: 300 },
    { src: roboto(400), fontWeight: 400 },
    { src: roboto(700), fontWeight: 700 },
  ],
});

// Break words at the same points a browser would (Liang patterns), so justified lines wrap like the HTML layout.
Font.registerHyphenationCallback((word) => hyphenateSync(word).split('\u00ad'));

const ACCENT = '#dc3522';
// The accent at 90% opacity on white, as the location lines are drawn in the HTML layout.
const ACCENT_SOFT = '#e04938';
const MUTED = '#7a7a7a';

/** Small caps are drawn as capitals at this fraction of the text size. */
const SC = 0.91;

const px = (n: number) => n * 0.75;
const mm = (n: number) => n * 2.8346;

const s = StyleSheet.create({
  page: {
    fontFamily: 'SourceSans',
    fontSize: 9.2,
    lineHeight: 1.28,
    color: '#333',
    backgroundColor: '#ffffff',
    paddingTop: mm(13),
    paddingHorizontal: mm(17),
    paddingBottom: 0,
  },
  header: { alignItems: 'center' },
  name: { marginTop: -2.5, fontFamily: 'Roboto', fontSize: 27, lineHeight: 1.1, letterSpacing: px(0.2), color: '#555' },
  nameFirst: { fontWeight: 300 },
  nameLast: { fontWeight: 700, color: '#222' },
  title: {
    marginTop: 5.2,
    fontSize: 6.6 * SC,
    lineHeight: `${6.6 * 1.28}pt`,
    fontWeight: 600,
    letterSpacing: px(0.7),
    color: ACCENT,
    textTransform: 'uppercase',
  },
  where: { marginTop: 2.2, fontSize: 8, lineHeight: `${8 * 1.28}pt`, color: MUTED },
  contact: { marginTop: 3.35, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  contactItem: { flexDirection: 'row', alignItems: 'center' },
  contactText: { fontFamily: 'Roboto', fontSize: 6.9, color: '#444', lineHeight: 1.28 },
  contactSep: { fontFamily: 'Roboto', fontSize: 6.9, color: '#999', marginHorizontal: px(8) },
  icon: { width: px(7.5), height: px(7.5), marginRight: px(3) },
  quote: { marginTop: 8, fontStyle: 'italic', fontSize: 8.3, color: '#333' },

  h2Row: { flexDirection: 'row', alignItems: 'center' },
  h2: { fontSize: 14.5, fontWeight: 700, color: '#222', lineHeight: 1 },
  rule: { flexGrow: 1, height: 0.8, backgroundColor: '#6b6b6b', marginTop: px(10), marginLeft: px(3) },
  summary: { fontSize: 8.7, lineHeight: 1.3, textAlign: 'justify' },

  entry: { marginBottom: px(9) },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  sub: { marginTop: px(3) },
  org: { fontWeight: 700, fontSize: 9.6, lineHeight: `${9.6 * 1.28}pt`, color: '#222' },
  orgEm: { fontWeight: 700, fontStyle: 'italic' },
  loc: { fontStyle: 'italic', color: ACCENT_SOFT, fontSize: 8.3, lineHeight: `${8.3 * 1.28}pt` },
  role: {
    fontSize: 7.4 * SC,
    lineHeight: `${7.4 * 1.28}pt`,
    fontWeight: 700,
    letterSpacing: px(0.35),
    color: '#333',
    textTransform: 'uppercase',
  },
  team: { fontSize: 7.4, lineHeight: `${7.4 * 1.28}pt`, fontWeight: 400, letterSpacing: 0, textTransform: 'none' },
  teamNote: { fontStyle: 'italic' },
  date: { fontStyle: 'italic', color: MUTED, fontSize: 7.4, lineHeight: `${7.4 * 1.28}pt` },

  ul: { marginTop: 0.7 },
  li: { flexDirection: 'row', marginBottom: px(1) },
  bullet: { width: px(11), fontSize: 8.5, lineHeight: 1.27, color: '#555', paddingLeft: px(2) },
  liText: { flex: 1, fontSize: 8.5, lineHeight: 1.27, textAlign: 'justify' },

  skillRow: { flexDirection: 'row', fontSize: 8.5 },
  skillLabel: { width: px(138), fontWeight: 700, color: '#222', fontSize: 8.5, lineHeight: `${8.5 * 1.28}pt` },
  skillItems: { flex: 1, color: '#444', fontSize: 8.5, lineHeight: `${8.5 * 1.28}pt` },

  footer: {
    position: 'absolute',
    left: mm(17),
    right: mm(17),
    bottom: mm(10) + 0.4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: 6.2 * SC,
    lineHeight: `${6.2 * 1.28}pt`,
    letterSpacing: px(0.4),
    color: '#888',
    textTransform: 'uppercase',
  },
  footerMid: { color: '#666' },
  footerName: { color: '#444' },
});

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
  <Svg viewBox="0 0 24 24" style={s.icon}>
    <Path d={d} fill="#444" />
  </Svg>
);

/** A section heading with its rule. `before` and `after` stand in for the CSS margins (which don't collapse here). */
const Heading = ({ children, before = px(17), after = 6.9 }: { children: string; before?: number; after?: number }) => (
  <View style={[s.h2Row, { marginTop: before, marginBottom: after }]}>
    <Text style={s.h2}>{children}</Text>
    <View style={s.rule} />
  </View>
);

const Bullets = ({ items }: { items: string[] }) => (
  <View style={s.ul}>
    {items.map((b) => (
      <View key={b} style={s.li} wrap={false}>
        <Text style={s.bullet}>•</Text>
        <Text style={s.liText}>{b}</Text>
      </View>
    ))}
  </View>
);

const PageFooter = ({ date, page }: { date: string; page: number }) => (
  <View style={s.footer} fixed>
    <Text>{date}</Text>
    <Text style={s.footerMid}>
      <Text style={s.footerName}>Pavitra Behre</Text> · Résumé
    </Text>
    <Text>{page}</Text>
  </View>
);

export default function ResumePdf() {
  const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  const [amazon, cisco] = resume.experience;

  return (
    <Document title={`${resume.name} - Résumé`} author={resume.name} subject="Résumé" language="en-US">
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <Text style={s.name}>
            <Text style={s.nameFirst}>Pavitra</Text> <Text style={s.nameLast}>Behre</Text>
          </Text>
          <Text style={s.title}>
            Computer Science {'  '}·{'  '} Software Engineer
          </Text>
          <Text style={s.where}>{resume.location}</Text>
          <View style={s.contact}>
            {[
              { d: icons.phone, t: printOnly.phone },
              { d: icons.mail, t: printOnly.email },
              { d: icons.web, t: 'pavitra.dev' },
              { d: icons.github, t: 'pavitra14' },
              { d: icons.linkedin, t: 'pavitrabehre' },
            ].map((c, i) => (
              <View key={c.t} style={s.contactItem}>
                {i > 0 && <Text style={s.contactSep}>|</Text>}
                <Icon d={c.d} />
                <Text style={s.contactText}>{c.t}</Text>
              </View>
            ))}
          </View>
          <Text style={s.quote}>“{resume.quote}”</Text>
        </View>

        <Heading before={8.95} after={px(11.6)}>
          Summary
        </Heading>
        <Text style={s.summary}>{resume.summary}</Text>

        <Heading>Work Experience</Heading>

        {[amazon, cisco].map((job) => (
          <View style={s.entry} key={job.org}>
            <View style={s.row}>
              <Text style={s.org}>{job.org}</Text>
              <Text style={s.loc}>{job.location}</Text>
            </View>
            {job.roles.map((role, i) => (
              <View key={`${job.org}-${role.team}`}>
                <View style={[s.row, s.sub, i > 0 ? { marginTop: px(7) } : {}]}>
                  <Text style={s.role}>
                    {role.title} · <Text style={s.team}>{role.team}</Text>
                    {role.teamNote && (
                      <Text style={s.team}>
                        {' '}
                        <Text style={s.teamNote}>({role.teamNote})</Text>
                      </Text>
                    )}
                  </Text>
                  <Text style={s.date}>{role.date ?? ''}</Text>
                </View>
                <Bullets items={role.bullets} />
              </View>
            ))}
          </View>
        ))}

        <PageFooter date={date} page={1} />
      </Page>

      <Page size="A4" style={s.page}>
        <Heading before={-3.8}>Skills</Heading>
        <View>
          {resume.skills.map((sk, i) => (
            <View key={sk.label} style={[s.skillRow, i > 0 ? { marginTop: px(1.5) } : {}]}>
              <Text style={s.skillLabel}>{sk.label === 'Platforms and Tools' ? 'Platforms/Tools' : sk.label}</Text>
              <Text style={s.skillItems}>{sk.items}</Text>
            </View>
          ))}
        </View>

        <Heading before={9.35}>Projects</Heading>
        {resume.projects.map((p, i) => (
          <View style={s.entry} key={p.name}>
            <View style={s.row}>
              <Text style={s.org}>{p.name}</Text>
              <Text style={s.loc}>{printOnly.projects[i].loc}</Text>
            </View>
            <View style={[s.row, s.sub]}>
              <Text style={s.role}>{printOnly.projects[i].kind}</Text>
              <Text style={s.date}>{p.date}</Text>
            </View>
            <Bullets items={[p.summary]} />
          </View>
        ))}

        <Heading before={2.6}>Education</Heading>
        <View>
          {resume.education.map((e, i) => (
            <View key={e.school}>
              <View style={s.row}>
                <Text style={s.org}>
                  {e.school}
                  {e.detail && (
                    <>
                      {' '}
                      (<Text style={s.orgEm}>{e.detail}</Text>)
                    </>
                  )}
                </Text>
                <Text style={s.loc}>{printOnly.educationLocation}</Text>
              </View>
              <View style={[s.row, s.sub, { paddingBottom: px(8) }, i === 0 ? { marginBottom: 8.2 } : {}]}>
                <Text style={s.role}>{e.credential}</Text>
                <Text style={s.date}>{e.date}</Text>
              </View>
            </View>
          ))}
        </View>

        <Heading before={9.35}>Achievements and Leadership</Heading>
        {resume.activities.map((a) => (
          <View style={s.entry} key={a.org}>
            <View style={s.row}>
              <Text style={s.org}>{a.org}</Text>
              <Text style={s.loc}>{a.location}</Text>
            </View>
            <View style={[s.row, s.sub]}>
              <Text style={s.role}>{a.role}</Text>
              <Text style={s.date}>{a.date}</Text>
            </View>
            <Bullets items={a.bullets} />
          </View>
        ))}

        <PageFooter date={date} page={2} />
      </Page>
    </Document>
  );
}
