import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME_EN: { title: string; entries: ResumeEntry[] } = {
  title: 'Résumé',
  entries: [
    {
      period: 'Aug 2026 - Now',
      place: 'PT Denso Indonesia · Bekasi',
      role: 'Digital Transformation Intern',
      points: [
        'Full-stack certification management system (React, TypeScript, Node.js, SQL Server)',
        'Replaced Excel and paper workflows across 5 core processes, with QR-verified certificates',
        '580+ automated tests and A ratings in SonarQube for reliability, security and maintainability',
      ],
    },
    {
      period: 'Apr - Sep 2026',
      place: 'Callour Studio · Purwokerto',
      role: 'Web Developer Intern',
      points: [
        'Built Morphus, an HTML/URL/PDF/Markdown-to-Figma plugin adopted by 100% of the team',
        'EZY GPS: payment flows and Stripe-to-GoHighLevel checkout migration on Webflow',
        'Mortgage London: static WordPress pages rebuilt as dynamic, Figma-accurate Elementor templates',
      ],
    },
    {
      period: 'Dec 2025',
      place: 'Bank Indonesia · Purwokerto',
      role: 'Statistics Data & Public Relations Intern',
      points: [
        'Chrome extension automating GNPIP data entry into Power Apps: days of input cut to hours',
        'PITUTUR-Wicara, a Gemini-powered public information chatbot with an admin dashboard',
        '2 operational dashboards for the Data Statistics & PR Unit',
      ],
    },
    {
      period: 'Aug - Nov 2025',
      place: 'Ministry of Agriculture RI · Jakarta',
      role: 'Research Intern',
      points: [
        'Built an LSTM ensemble forecasting 112 food commodities over 31 years of data, MAPE 3.72%',
        'Shipped it as microservices: FastAPI + Laravel 11 + MySQL, containerized with Docker',
      ],
    },
    {
      period: '2023 - 2024',
      place: 'Universitas Jenderal Soedirman',
      role: 'Informatics · Lab Assistant & BEM Data Lead',
      points: [
        'Coordinator Lab Assistant of Web Programming: led 5 assistants and mentored 60+ students',
        'Lab Assistant of Database: guided 40+ students per semester in SQL and schema design',
        'Lead Director General of Data Analytics, BEM UNSOED: ran the student data platform (5,600 visitors)',
      ],
    },
  ],
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: RESUME_EN,
  zh: RESUME_EN,
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1] as const
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
