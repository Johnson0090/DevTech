/**
 * Project portfolio.
 *
 * The brief requires real projects only — nothing here is invented. The array
 * ships empty and both the projects page and the project detail pages are
 * fully implemented, so adding an entry below publishes it immediately.
 *
 * Copy this shape for each real project:
 *
 *   {
 *     slug: 'sensor-based-irrigation-rig',        // used in /projects/<slug>
 *     title: 'Sensor-Based Irrigation Rig',
 *     category: 'Automation',                     // must match a category id
 *     summary: 'One or two sentences for the card.',
 *     overview: 'Full overview paragraph for the detail page.',
 *     challenge: 'The problem or challenge addressed.',
 *     objectives: ['Objective one', 'Objective two'],
 *     components: ['Arduino Uno', 'Soil moisture sensor'],
 *     howItWorks: 'Plain description of how the project works.',
 *     outcome: 'What the completed project demonstrated.',
 *     media: 'robot',                             // illustration key
 *     featured: true,                             // show on the homepage
 *     date: '2026-03-01',
 *   }
 */

export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'software', label: 'Software Development' },
  { id: 'web', label: 'Web Development' },
  { id: 'stem', label: 'STEM Projects' },
  { id: 'automation', label: 'Automation' },
]

export const projects = []

export function getProject(slug) {
  return projects.find((project) => project.slug === slug)
}

export function relatedProjects(project, limit = 3) {
  return projects
    .filter((item) => item.slug !== project.slug)
    .sort(
      (a, b) =>
        Number(b.category === project.category) - Number(a.category === project.category),
    )
    .slice(0, limit)
}
