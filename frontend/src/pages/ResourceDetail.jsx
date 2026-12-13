import { Link, useParams } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import useApi from '../hooks/useApi'
import Media from '../components/Media'
import { ArrowLink, CTABand, EmptyState, Section, Tag } from '../components/ui'
import { ResourceCard } from '../components/cards'
import { formatDate, getResource, relatedResources, resourceCategories } from '../data/resources'
import { mapPost } from '../lib/content'
import { paragraphs } from '../lib/format'

export default function ResourceDetail() {
  const { slug } = useParams()
  const { data, loading, error } = useApi(slug ? `/posts/${slug}` : null, { auth: false })
  const resource = data?.post ? mapPost(data.post) : getResource(slug)

  usePageMeta({
    title: resource ? resource.title : 'Resource not found',
    description: resource?.summary || 'This resource could not be found.',
    type: 'article',
    publishedTime: resource?.date,
  })

  if (loading && !resource) {
    return (
      <Section>
        <p className="section-text">Loading resource…</p>
      </Section>
    )
  }

  if (!resource) {
    return (
      <Section>
        <EmptyState
          icon="book"
          title="Resource not found"
          text={
            error
              ? 'The resource list could not be loaded. Check your connection and try again.'
              : 'This article may have been moved or is no longer available.'
          }
          action={{ to: '/resources', label: 'Back to Resources' }}
        />
      </Section>
    )
  }

  const category =
    resourceCategories.find((item) => item.id === resource.category)?.label || resource.category
  const related = relatedResources(resource)
  const body = paragraphs(resource.content)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/resources">Resources</Link>
            <span aria-hidden="true">/</span>
            <span>{resource.title}</span>
          </nav>
          <div className="page-hero-inner">
            <div>
              <div className="resource-meta">
                <Tag>{category}</Tag>
                <span>{formatDate(resource.date)}</span>
                {resource.author && <span>· {resource.author}</span>}
              </div>
              <h1>{resource.title}</h1>
              <p className="lead">{resource.summary}</p>
            </div>
            <Media
              kind={resource.media || 'code'}
              src={resource.imageUrl}
              label={resource.title}
            />
          </div>
        </div>
      </section>

      <Section>
        <div className="article-layout">
          <article className="article-body">
            {body.length > 0
              ? body.map((part, index) => <p key={index}>{part}</p>)
              : resource.sections?.map((section) => (
                  <section key={section.heading}>
                    <h2>{section.heading}</h2>
                    <p>{section.body}</p>
                  </section>
                ))}
          </article>

          <aside className="detail-aside">
            <div className="panel panel-accent">
              <h3>Learn with DevTech</h3>
              <p>
                Our programmes turn these ideas into hands-on sessions, with projects you build
                yourself.
              </p>
              <ArrowLink to="/programmes">View Programmes</ArrowLink>
            </div>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="subtle">
          <div className="section-head-row">
            <div className="section-heading">
              <p className="eyebrow">Keep reading</p>
              <h2>Related resources</h2>
            </div>
            <ArrowLink to="/resources">View all resources</ArrowLink>
          </div>
          <div className="resource-grid">
            {related.map((item) => (
              <ResourceCard resource={item} key={item.slug} />
            ))}
          </div>
        </Section>
      )}

      <CTABand
        title="Want to go further?"
        text="Talk to us about training, a school partnership or a digital project."
        primary={{ to: '/contact', label: 'Contact Us' }}
        secondary={{ to: '/schools', label: 'Schools & Organisations' }}
      />
    </>
  )
}
