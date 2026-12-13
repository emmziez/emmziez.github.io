import { languages, home } from './profile'
import { projects } from './projects'
export const paths = () =>
  languages.map((lang) => ({ params: { lang: lang === 'es' ? undefined : 'en' }, props: { lang } }))
export const cases = () =>
  paths().flatMap(({ params, props }) =>
    projects.map((project, index) => ({
      params: { ...params, slug: project.slug },
      props: { ...props, project, index },
    })),
  )
export const sitemap = languages.flatMap((lang) =>
  ['', 'archivo/', 'cv/', ...projects.map((p) => 'proyectos/' + p.slug + '/')].map(
    (path) => home(lang) + path,
  ),
)
