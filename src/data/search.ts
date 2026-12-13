import { home, profile, translate, type Lang } from './profile'
import { portfolioOrigin } from './site.mjs'
import { work, type Project } from './projects'

export type Section = 'inicio' | 'proyectos' | 'archivo' | 'cv'
export const absolute = (path: string) => new URL(path, portfolioOrigin).href

export function searchData(lang: Lang, section: Section, path: string, title: string, description: string, project?: Project) {
  const t = translate(lang)
  const url = absolute(path)
  const site = {
    '@type': 'WebSite', '@id': absolute('/#website'), url: absolute('/'),
    name: profile.name, inLanguage: ['es', 'en'],
  }
  const author = {
    '@type': 'Person', '@id': absolute('/#emelie-rowland'), name: profile.name,
    url: absolute('/'), image: absolute('/art/emelie.webp'),
    sameAs: [profile.linkedin, profile.github], knowsLanguage: ['es', 'en'],
    jobTitle: profile.title[lang], description: profile.tagline[lang],
  }
  const person = { '@id': author['@id'] }
  const page = {
    '@id': url + '#page', url, name: title, inLanguage: lang, description,
    isPartOf: { '@id': site['@id'] }, author: person,
    ...(section !== 'inicio' && { breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t('Portafolio', 'Portfolio'), item: absolute(home(lang)) },
        { '@type': 'ListItem', position: 2, name: project?.name ?? title.split(' | ')[0], item: url },
      ],
    } }),
  }
  const detail = project ? {
    '@type': 'WebPage',
    mainEntity: {
      '@type': 'CreativeWork', '@id': url + '#case', name: title, creator: person,
      description, inLanguage: lang, genre: project.category[lang],
      image: project.shots.map(shot => absolute(work(lang, shot.file + '.webp'))),
    },
  } : section === 'archivo' ? {
    '@type': 'CollectionPage',
  } : {
    '@type': 'ProfilePage', mainEntity: person,
  }
  return { '@context': 'https://schema.org', '@graph': [site, author, { ...page, ...detail }] }
}
