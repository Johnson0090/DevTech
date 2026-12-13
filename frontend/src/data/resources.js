/**
 * Learning resources and articles.
 *
 * Ships empty on purpose: publication dates, authors and article content must
 * come from the company rather than being generated. The resources listing,
 * category filtering, search and article detail pages are all implemented, so
 * adding an entry below publishes it immediately.
 *
 * Copy this shape for each resource:
 *
 *   {
 *     slug: 'first-arduino-circuit',
 *     title: 'Your First Arduino Circuit',
 *     category: 'robotics',            // must match a category id
 *     summary: 'Short introduction shown on the card.',
 *     date: '2026-02-14',
 *     author: 'DevTech Academy',
 *     media: 'chip',                   // illustration key
 *     sections: [
 *       { heading: 'What you need', body: 'Paragraph text.' },
 *       { heading: 'Wiring it up', body: 'Paragraph text.' },
 *     ],
 *   }
 */

export const resourceCategories = [
  { id: 'all', label: 'All Resources' },
  { id: 'coding', label: 'Coding Tutorials' },
  { id: 'robotics', label: 'Robotics and Electronics' },
  { id: 'stem', label: 'STEM Education' },
  { id: 'digital-skills', label: 'Digital Skills' },
  { id: 'insights', label: 'Technology Insights' },
]

export const resources = []

export function getResource(slug) {
  return resources.find((resource) => resource.slug === slug)
}

export function relatedResources(resource, limit = 3) {
  return resources
    .filter((item) => item.slug !== resource.slug)
    .sort(
      (a, b) =>
        Number(b.category === resource.category) -
        Number(a.category === resource.category),
    )
    .slice(0, limit)
}

export function formatDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
