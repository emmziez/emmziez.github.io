import { languages, home } from './profile'
import { projects, work, slide } from './projects'
import { groups } from './archive'
export const paths = () =>
  languages.map((lang) => ({ params: { lang: lang === 'es' ? undefined : 'en' }, props: { lang } }))
export const cases = () =>
  paths().flatMap(({ params, props }) =>
    projects.map((project, index) => ({
      params: { ...params, slug: project.slug },
      props: { ...props, project, index },
    })),
  )
export const sitemap = languages.flatMap((lang) => [
  { path: home(lang), images: ['/art/emelie.webp'] },
  { path: home(lang) + 'archivo/', images: groups.flatMap(g => g.items.map(i => '/work/' + i.path)) },
  { path: home(lang) + 'cv/', images: [] },
  ...projects.map(p => ({
    path: home(lang) + 'proyectos/' + p.slug + '/',
    images: [
      ...p.shots.map(s => work(lang, s.file + '.webp')),
      ...[1, 2, 3, 4, 5].map(n => slide(lang, p, n)),
    ],
  })),
])
