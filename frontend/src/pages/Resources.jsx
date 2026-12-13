import { useMemo, useState } from 'react'
import usePageMeta from '../hooks/usePageMeta'
import useApi from '../hooks/useApi'
import Media from '../components/Media'
import { CTABand, EmptyState, PageHero, Section } from '../components/ui'
import { ResourceCard } from '../components/cards'
import { resourceCategories, resources as localResources } from '../data/resources'
import { mapPost } from '../lib/content'

export default function Resources() {
  usePageMeta({
    title: 'Resources',
    description:
      'Coding tutorials, robotics and electronics guides, STEM education notes and digital skills articles from DevTech IT Solutions.',
  })

  const [active, setActive] = useState('all')
  const [query, setQuery] = useState('')
  const { data, loading, error } = useApi('/posts?limit=100', { auth: false })

  const resources = useMemo(
    () => (error ? localResources : (data?.posts || []).map(mapPost)),
    [data, error],
  )

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase()
    return resources.filter((resource) => {
      const matchesCategory = active === 'all' || resource.category === active
      const matchesQuery =
        term.length === 0 ||
        resource.title.toLowerCase().includes(term) ||
        resource.summary.toLowerCase().includes(term)
      return matchesCategory && matchesQuery
    })
  }, [active, query, resources])

  const filtering = active !== 'all' || query.trim().length > 0

  return (
    <>
      <PageHero
        page="resources"
        eyebrow="Resources"
        title="Learn Something New"
        subtitle="Guides, tutorials and articles on coding, robotics, electronics and digital skills."
        media={<Media kind="chip" label="Learning resources" />}
      />

      <Section>
        <div className="search-row">
          <div className="search-field">
            <label className="visually-hidden" htmlFor="resource-search">
              Search resources
            </label>
            <input
              id="resource-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles and tutorials"
            />
          </div>
          <p className="result-count">
            {visible.length} {visible.length === 1 ? 'resource' : 'resources'}
          </p>
        </div>

        <div className="filters" role="group" aria-label="Filter resources by category">
          {resourceCategories.map((category) => (
            <button
              type="button"
              key={category.id}
              className="filter-btn"
              aria-pressed={active === category.id}
              onClick={() => setActive(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="section-text">Loading resources…</p>
        ) : visible.length > 0 ? (
          <div className="resource-grid">
            {visible.map((resource) => (
              <ResourceCard resource={resource} key={resource.slug} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={filtering ? 'search' : 'book'}
            title={
              resources.length === 0
                ? 'Resources are on the way'
                : filtering
                  ? 'No resources match your search'
                  : 'No resources in this category yet'
            }
            text={
              resources.length === 0
                ? 'We publish articles and tutorials once reviewed. Tell us what you would like us to cover.'
                : 'Try another category or search term, or ask us directly.'
            }
            action={{ to: '/contact', label: 'Suggest a topic' }}
          />
        )}
      </Section>

      <CTABand
        title="Prefer to learn with us?"
        text="Our programmes pair these ideas with hands-on sessions and projects you build yourself."
        primary={{ to: '/programmes', label: 'View Programmes' }}
        secondary={{ to: '/contact', label: 'Ask a Question' }}
      />
    </>
  )
}
