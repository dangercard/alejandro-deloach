// All site content lives here. Filled in from the résumé (~/Documents/Resume/resume.md, Aug 2026).

export type ArtKind = 'trail' | 'bars' | 'grid' | 'line'

export type Link = { label: string; href: string }

export type Project = {
  name: string
  /** Shown at the right of the project list. Leave out if unknown. */
  year?: string
  summary: string
  /** Short facts shown under the summary in the project list, joined with " · ". */
  highlights?: string[]
  description: string
  role?: string
  stack?: string
  links: Link[]
  /**
   * Path to a screenshot in /public (e.g. "/projects/el-yunque.webp"). Falls back to `art` when missing.
   * Use WebP about 1000 px wide: it shows at ~500 px, and twice that stays sharp on high-density screens.
   */
  image?: string
  /** The screenshot's width and height in pixels, so the page saves its space before it loads. */
  imageSize?: [number, number]
  art: ArtKind
}

export type Job = {
  when: string
  title: string
  org: string
  text: string
  /** Optional small tag shown beside the title, e.g. "Education". */
  label?: string
}

export const site = {
  name: 'Alejandro Deloach',
  role: 'Software Engineer',
  intro: 'Building React apps and internal tools that make complex data easy to work with.',
  location: 'Luquillo, Puerto Rico',
  availability: 'Open to one-time projects or full-time roles',
  email: 'alex.deloach9@gmail.com',
  /** Served from public/resume.pdf. Set to null to hide the button. */
  resumeUrl: '/resume.pdf' as string | null,
  /** Put a photo in public/ and set this to its path, or leave null for the placeholder. */
  portrait: '/portrait.webp' as string | null,
  /** The unedited photo, shown when hovering or tapping the portrait. Set to null to turn that off. */
  portraitOriginal: '/portrait-photo.jpg' as string | null,
  elsewhere: [
    { label: 'GitHub', href: 'https://github.com/dangercard' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alejandro-deloach-b190a4160' },
    { label: 'Steam', href: 'https://steamcommunity.com/id/sneakysnorunt/' },
  ] satisfies Link[],
}

export const about = {
  heading: 'I like turning messy data into something people can read and use.',
  paragraphs: [
    "I've been building for the web since 2015, starting at the University of Puerto Rico. In my final year as a student, I helped modernize the university's inventory tracking with a React Native barcode scanner.",
    "For the past five years I worked as a front-end engineer, turning large, complex JSON datasets into detailed reports. Some replaced an older system's reports with a modern UI; others I built from scratch.",
    "This past year I've been using my skills and building with AI, both as a tool and as a feature.",
    "I spend a lot of my free time outdoors with my cat hoping to find new and exciting species. I'm also a big gamer, especially indie games, where the most unique ideas and new genres tend to show up.",
  ],
  skills: ['JavaScript', 'React','React Native', 'Redux', 'Node.js', 'PHP', 'Go', 'MySQL', 'MongoDB', 'Astro', 'Git', 'Linux', 'Claude Code'],
}

export const projectsPage = {
  heading: "Things I've built",
  lede: 'Built in Luquillo, Puerto Rico. Most of my side projects start close to home.',
}

export const projects: Project[] = [
  {
    name: 'El Yunque Wildlife',
    summary: 'Photo catalog of El Yunque rainforest wildlife',
    // From the site's stats on 2026-12-01. These grow over time; update them now and then.
    highlights: ['150+ observations', '98 species', '19 endemic'],
    description:
      'A photo gallery cataloging the flora and fauna of El Yunque National Rainforest and Puerto Rico in general. It pulls and normalizes observation records from my account using the public iNaturalist API at build time. A daily GitHub Actions rebuild picks up new observations.',
    role: 'Solo project',
    stack: 'Astro, iNaturalist API, Cloudflare Pages, GitHub Actions',
    links: [{ label: 'Visit site', href: 'https://elyunquewildlife.com' }],
    image: '/projects/el-yunque-wildlife.webp',
    imageSize: [1000, 539],
    art: 'trail',
  },
  {
    name: 'Storm Trails',
    summary: 'Every tropical cyclone on record, on a map',
    highlights: ['Since 1842', 'Worldwide', 'Updated weekly'],
    description:
      'Maps every tropical cyclone recorded worldwide since 1842. Filter by season, basin and strength, play storms through time, or see which storms passed near a country, city or point, with a report you can print or download. Each storm shows its peak wind, pressure, energy (ACE), landfalls, wind field and the sea temperature beneath it. The data is rebuilt every week from NOAA archives by a GitHub Action.',
    role: 'Solo project',
    stack: 'React, TypeScript, MapLibre GL, NOAA IBTrACS data, Cloudflare Workers, GitHub Actions',
    links: [{ label: 'Visit site', href: 'https://stormtrails.com' }],
    image: '/projects/storm-trails.webp',
    imageSize: [1000, 539],
    art: 'line',
  },
  {
    name: 'Pixelscape',
    summary: 'Turns photos into pixel art in the browser',
    highlights: ['Runs in your browser', 'Nothing uploaded', 'PNG up to 8×'],
    description:
      'Turns a photo into a pixel-art scene, such as a game background, a profile picture or a sticker, entirely in the browser, so nothing is uploaded. Choose a size, look and palette (from the photo, a preset like PICO-8, or a palette file), with optional dithering, outlines, drop shadows and background removal, then download a PNG at up to 8×. The image processing runs in Web Workers so the editor stays responsive.',
    role: 'Solo project',
    stack: 'React, TypeScript, Canvas, Web Workers, Cloudflare Workers',
    links: [{ label: 'Visit site', href: 'https://pixelscape.app' }],
    image: '/projects/pixelscape.webp',
    imageSize: [1000, 525],
    art: 'grid',
  },
]

export const experience: Job[] = [
  {
    when: 'Aug 2021 – Jul 2026',
    title: 'Front End Engineer',
    org: 'AdQuire Media',
    text: 'Built and maintained a new internal company manager from scratch with React + Redux Toolkit, connected to existing Go services. Focused on detailed reporting, large json datasets, documentation, and LLM-powered help and summarization tools.',
  },
  {
    when: 'Jun 2019 – Jun 2020',
    title: 'Full Stack Developer',
    org: 'ENIUM Capital Group',
    text: 'Built new features and fixed bugs in a React and Redux financial portal for solar project loans, with some .NET Core back-end work and code reviews.',
  },
  {
    when: 'Feb 2015 – Jun 2019',
    title: 'Full Stack Web Developer',
    org: 'Center for Applied Tropical Ecology and Conservation (CATEC), UPR-RP',
    text: 'Developed web and app tools for campus departments, front end + back end, using HTML, JavaScript and PHP.',
  },
  {
    when: '2013 – 2019',
    title: 'B.S. Computer Science',
    org: 'University of Puerto Rico, Río Piedras',
    text: '',
    label: 'Education',
  },
]
