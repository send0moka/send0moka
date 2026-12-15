// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

const WORKS_EN: WorksLang = {
  title: 'Works',
  closeLabel: 'Back',
  openLabel: 'Explore',
  hint: 'Keep scrolling',
  awardsLabel: 'Highlights',
  visitLabel: 'Visit site',
  detailPlaceholder: 'Project description coming soon',
  phImageLabel: 'Image / Video',
  phButtonLabel: 'Link button',
  countLabel: (n) => `${n} projects`,
  sections: [
    {
      id: 'systems',
      no: '01',
      title: 'Full-Stack Systems',
      tagline: 'React · Node.js · Laravel · SQL',
      items: [
        { name: 'LSP Denso Indonesia', meta: 'Certification system', tags: ['React', 'Node.js', 'SQL Server'], slug: 'lsp-denso' },
        { name: 'SIKOLBIA', meta: 'Food security platform', tags: ['Laravel', 'FastAPI', 'LSTM'], slug: 'sikolbia' },
      ],
    },
    {
      id: 'client',
      no: '02',
      title: 'Client Websites',
      tagline: 'Callour Studio',
      items: [
        { name: 'Mortgage London', meta: 'WordPress · Elementor', slug: 'mortgage-london' },
        { name: 'EZY GPS', meta: 'Webflow · GoHighLevel', slug: 'ezy-gps' },
        { name: 'GIC WordPress', meta: 'Custom theme', slug: 'gic-wordpress' },
        { name: 'Kohai', meta: 'Framer · JavaScript', slug: 'kohai' },
      ],
    },
    {
      id: 'tools',
      no: '03',
      title: 'Tools & Automation',
      tagline: 'Plugins · Extensions',
      items: [
        { name: 'Morphus', meta: 'Figma plugin', tags: ['Adopted by 100% of the team'], slug: 'morphus' },
        { name: 'GNPIP Automation', meta: 'Chrome extension', tags: ['Bank Indonesia'], slug: 'gnpip-automation' },
      ],
    },
    {
      id: 'ai',
      no: '04',
      title: 'AI & Computer Vision',
      tagline: 'Gemini · RAG · OpenCV',
      items: [
        { name: 'PITUTUR-Wicara', meta: 'RAG chatbot', tags: ['Gemini', 'Streamlit'], slug: 'pitutur-wicara' },
        { name: 'Chrometry', meta: 'Shape & color detection', tags: ['88.9% accuracy'], slug: 'chrometry' },
      ],
    },
  ],
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: WORKS_EN,
  en: WORKS_EN,
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
// Add cover images to public/p3d/works/covers/ and list them here, e.g. systems: '/p3d/works/covers/systems.jpg'
export const SECTION_COVERS: Record<string, string> = {}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
