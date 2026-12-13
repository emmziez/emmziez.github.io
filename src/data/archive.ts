import { l } from './profile'

export const categories = {
  signal: l('Redes', 'Social media'),
  email: l('Email marketing', 'Email marketing'),
  branding: l('Identidad de marca', 'Brand identity'),
  editorial: l('Menús', 'Menus'),
  ui: l('Interfaces', 'Interfaces'),
}
export const roles = {
  line: l('Línea gráfica', 'Visual direction'),
  refresh: l('Renovación gráfica', 'Design refresh'),
  campaign: l('Diseño para redes', 'Social media design'),
}
type Label = ReturnType<typeof l>
type Category = keyof typeof categories
type Role = keyof typeof roles
type Group = {
  id: string
  brand: string
  title: Label
  categories: Category[]
  color: string
  role?: Role
  items: { path: string, name: Label }[]
}

function bundle(id: string, brand: string, title: Label, categories: Category[], color: string,
  paths: [string, string, ...string[]], role?: Role): Group {
  const name = l(brand + ' - ' + title.es, brand + ' - ' + title.en)
  return { id, brand, title, categories, color, role, items: paths.map(path => ({ path, name })) }
}

function social(id: string, brand: string, title: Label, color: string, role: Role = 'campaign',
  source = id, count: 2 | 3 = 3) {
  const path = (n: number) => 'signal/' + source + (n === 1 && source === id ? '' : '-' + n) + '.webp'
  return bundle(id, brand, title, ['signal'], color,
    count === 3 ? [path(1), path(2), path(3)] : [path(1), path(2)], role)
}

export const campaigns = [
  social('blindside', 'Blindside', l('Black Friday y Cyber Monday', 'Black Friday & Cyber Monday'), '#507344', 'line', 'blindside-sale', 2),
  social('wff', 'WFF', l('Campaña de participación', 'Community Outreach'), '#23519b', 'refresh', 'wff-community'),
  social('two-claws', 'Two Claws', l('Carrusel del menú', 'Menu Carousel'), '#9e452c', 'campaign', 'two-claws-oct'),
  social('panda', 'Panda King', l('Promoción del menú', 'Menu Campaign'), '#a33236', 'campaign', 'panda-menu'),
  social('noo', 'NŌŌ', l('Campaña de sabores', 'Flavor Campaign'), '#ab3265', 'line'),
  social('smokey', 'Smokey Mountain', l('Campaña de producto', 'Product Campaign'), '#43694c', 'line'),
  social('yokai', 'Yokai Ramen Bistro', l('Campaña de invierno', 'Winter Campaign'), '#8d3a2d', 'refresh'),
  social('bow', 'The BOW Collective', l('Comunidad', 'Community Campaign'), '#326052', 'refresh'),
  social('poke-bros', 'Poke Bros', l('Campaña de pedidos', 'Ordering Campaign'), '#257079', 'refresh'),
  social('poke-sis', 'Poke Sis', l('Promoción del menú', 'Menu Campaign'), '#9b406c', 'refresh'),
  social('showplace', 'Showplace', l('Campaña navideña', 'Holiday Campaign'), '#8b242f'),
  social('shuang', 'Shuang Xi Chinese Kitchen', l('Campaña de temporada', 'Seasonal Campaign'), '#962e35'),
  social('hibachi', 'Hibachi OMG!', l('Eventos privados', 'Private Events'), '#89432b'),
  social('yummy', 'Yummy Bowl', l('Promoción de locales', 'Location Campaign'), '#9c4926', 'campaign', 'yummy', 2),
  social('gogibop', 'Gogibop', l('Campaña de pedidos', 'Ordering Campaign'), '#768737', 'campaign', 'gogibop', 2),
  social('beijing', 'Beijing Cafe', l('Promoción del menú', 'Menu Campaign'), '#933833', 'campaign', 'beijing', 2),
  social('medina', 'Yokai Medina', l('Campaña de temporada', 'Seasonal Campaign'), '#9e3731'),
  social('pmcs', 'PMCS', l('Comunicación corporativa', 'Corporate Communications'), '#205373'),
  social('odrg', 'ODRG', l('Campaña institucional', 'Corporate Campaign'), '#972765'),
  social('odgs', 'ODGS', l('Campaña informativa', 'Awareness Campaign'), '#2c5679'),
]

// Only the October series. Each image is an excerpt of a different campaign.
export const tripleB = bundle('triple-b', 'Triple B Outdoors',
  l('Email marketing de octubre', 'October Email Marketing'), ['email'], '#75513b',
  ['signal/email/flannel.webp', 'signal/email/monthly.webp', 'signal/email/halloween.webp'], 'line')
export const asetGroup = bundle('aset', 'ASET Partners', categories.branding, ['branding'], '#872556',
  ['signal/aset-guide.webp', 'signal/aset-structure.webp', 'signal/aset-contrast.webp',
   'signal/aset-palette.webp', 'signal/aset-apparel.webp'])
export const bucoGroup = bundle('buco', 'Buco', l('Identidad e interfaz', 'Brand Identity & UI'),
  ['branding', 'ui'], '#b95123', ['buco-1.webp', 'buco-3.webp', 'buco-5.webp', 'buco-2.webp', 'buco-4.webp'])
export const aset = asetGroup.items
export const buco = bucoGroup.items.slice(0, 2)

export const groups = [
  ...campaigns.slice(0, 4), tripleB, asetGroup, ...campaigns.slice(4, 10), bucoGroup,
  bundle('lunch', 'Lunch & Dinner', l('Diseño de menú', 'Menu Design'), ['editorial'], '#915627',
    ['folio-3.png', 'folio-4.png']),
  bundle('meson', 'Meson', l('Aplicaciones de marca', 'Brand Applications'), ['branding'], '#584cc3',
    ['meson.svg', 'meson-symbol.svg']),
  ...campaigns.slice(10),
]
export type ClientGroup = Group
