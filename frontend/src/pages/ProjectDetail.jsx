import { Link, useParams } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import useApi from '../hooks/useApi'
import Media from '../components/Media'
import { ArrowLink, Bullets, CTABand, EmptyState, Section, Tag } from '../components/ui'
import { getProject, projectCategories, relatedProjects } from '../data/projects'
import { ProjectCard } from '../components/cards'
import { formatDate } from '../data/resources'
import { mapProject } from '../lib/content'
import { paragraphs } from '../lib/format'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { data, loading, error } = useApi(slug ? `/projects/${slug}` : null, { auth: false })
  const project = data?.project ? mapProject(data.project) : getProject(slug)

  usePageMeta({
    title: project ? project.title : 'Project not found',
    description: project?.summary || 'This project could not be found.',
  })

  if (loading && !project) {
    return (
      <Section>
        <p className="section-text">Loading project…</p>
      </Section>
    )
  }

  if (!project) {
    return (
      <Section>
        <EmptyState
          icon="compass"
          title="Project not found"
          text={
            error
              ? 'The project list could not be loaded. Check your connection and try again.'
              : 'The project you are looking for may have been moved or removed.'
          }
          action={{ to: '/projects', label: 'Back to Projects' }}
        />
      </Section>
    )
  }

  const category =
    projectCategories.find((item) => item.id === project.category)?.label || project.category
  const related = relatedProjects(project)
  const overview = paragraphs(project.description)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/projects">Projects</Link>
            <span aria-hidden="true">/</span>
            <span>{project.title}</span>
          </nav>
          <div className="page-hero-inner">
            <div>
              <div className="project-meta">
                <Tag>{category}</Tag>
                {project.date && <span>{formatDate(project.date)}</span>}
              </div>
              <h1>{project.title}</h1>
              <p className="lead">{project.summary}</p>
            </div>
            <Media
              kind={project.media || 'robot'}
              src={project.imageUrl}
              label={project.title}
            />
          </div>
        </div>
      </section>

      <Section>
        <div className="article-layout">
          <article className="article-body">
            <h2>Overview</h2>
            {overview.length > 0 ? (
              overview.map((part, index) => <p key={index}>{part}</p>)
            ) : (
              <p>{project.overview}</p>
            )}

            {project.challenge && (
              <>
                <h2>The challenge</h2>
                <p>{project.challenge}</p>
              </>
            )}

            {project.objectives?.length > 0 && (
              <>
                <h2>Objectives</h2>
                <Bullets items={project.objectives} />
              </>
            )}

            {project.howItWorks && (
              <>
                <h2>How it works</h2>
                <p>{project.howItWorks}</p>
              </>
            )}

            {project.outcome && (
              <>
                <h2>Outcome</h2>
                <p>{project.outcome}</p>
              </>
            )}
          </article>

          <aside className="detail-aside">
            {project.components?.length > 0 && (
              <div className="panel">
                <h3>Components and tools</h3>
                <ul className="component-list">
                  {project.components.map((component) => (
                    <li key={component}>{component}</li>
                  ))}
                </ul>
              </div>
            )}
            {project.technologies?.length > 0 && (
              <div className="panel">
                <h3>Technologies</h3>
                <div className="tag-row">
                  {project.technologies.map((technology) => (
                    <Tag key={technology}>{technology}</Tag>
                  ))}
                </div>
              </div>
            )}
            {project.client && (
              <div className="panel">
                <h3>Client</h3>
                <p>{project.client}</p>
              </div>
            )}
            <div className="panel panel-accent">
              <h3>Build something similar</h3>
              <p>
                Tell us about your own project and we will help you plan, prototype and develop it.
              </p>
              <ArrowLink to="/contact">Talk to DevTech</ArrowLink>
            </div>
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="subtle">
          <div className="section-head-row">
            <div className="section-heading">
              <p className="eyebrow">More work</p>
              <h2>Related projects</h2>
            </div>
            <ArrowLink to="/projects">View all projects</ArrowLink>
          </div>
          <div className="project-grid">
            {related.map((item) => (
              <ProjectCard project={item} key={item.slug} />
            ))}
          </div>
        </Section>
      )}

      <CTABand
        title="Have a project in mind?"
        text="Describe the problem you want to solve and we will suggest a practical way to build it."
        primary={{ to: '/contact', label: 'Start a Conversation' }}
        secondary={{ to: '/projects', label: 'Back to Projects' }}
      />
    </>
  )
}
