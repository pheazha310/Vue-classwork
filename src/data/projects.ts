export type Project = {
  id: number
  title: string
  summary: string
  details: string
  stack: string[]
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Studio Notes',
    summary: 'A compact writing space for drafts, tags, and quick publishing.',
    details:
      'Studio Notes is a lightweight portfolio blog concept focused on fast publishing, tidy navigation, and clear reading flows.',
    stack: ['Vue', 'Vue Router', 'TypeScript'],
  },
  {
    id: 2,
    title: 'Pixel Atlas',
    summary: 'A gallery-style project showcase for design systems and visuals.',
    details:
      'Pixel Atlas presents case studies with strong image hierarchy, route-based project pages, and a polished card layout.',
    stack: ['Vue', 'CSS Grid', 'Router'],
  },
  {
    id: 3,
    title: 'Launch Board',
    summary: 'A small product landing experience with routing and content sections.',
    details:
      'Launch Board demonstrates navigation, dynamic project details, and a structure that can scale from a practice exercise into a real site.',
    stack: ['Vue 3', 'SPA Routing', 'Responsive UI'],
  },
]

export function getProjectById(id: string) {
  return projects.find((project) => String(project.id) === id)
}
