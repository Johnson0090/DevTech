import { Link } from 'react-router-dom'
import Media from './Media'
import { ArrowLink, Bullets, Tag } from './ui'
import { projectCategories } from '../data/projects'
import { resourceCategories, formatDate } from '../data/resources'

export function ProjectCard({ project }) {
  const category =
    projectCategories.find((item) => item.id === project.category)?.label || project.category

  return (
    <article className="project-card">
      <Media kind={project.media || 'robot'} src={project.imageUrl} decorative />
      <div className="project-body">
        <div className="project-meta">
          <Tag>{category}</Tag>
        </div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        {project.technologies?.length > 0 && (
          <p className="project-meta">{project.technologies.join(' · ')}</p>
        )}
        <ArrowLink to={`/projects/${project.slug}`}>View Details</ArrowLink>
      </div>
    </article>
  )
}

export function ResourceCard({ resource }) {
  const category =
    resourceCategories.find((item) => item.id === resource.category)?.label || resource.category

  return (
    <article className="resource-card">
      <Media kind={resource.media || 'code'} src={resource.imageUrl} decorative />
      <div className="resource-body">
        <div className="resource-meta">
          <Tag>{category}</Tag>
          <span>{formatDate(resource.date)}</span>
        </div>
        <h3>{resource.title}</h3>
        <p>{resource.summary}</p>
        <ArrowLink to={`/resources/${resource.slug}`}>Read More</ArrowLink>
      </div>
    </article>
  )
}

export function PackageCard({ item }) {
  const meta = [item.ageGroup && `Ages ${item.ageGroup}`, item.duration].filter(Boolean).join(' · ')

  return (
    <article className={`package-card ${item.accent === 'navy' ? 'is-featured' : ''}`}>
      <div className="package-head">
        <span className="package-name">{item.name}</span>
      </div>
      <p className="package-tagline">{item.tagline}</p>
      {item.areas?.length > 0 ? (
        <Bullets items={item.areas.slice(0, 4)} className="package-areas" />
      ) : (
        item.description && <p className="package-text">{item.description}</p>
      )}
      {meta && <p className="package-meta">{meta}</p>}
      <Link
        className="button button-ghost"
        to={`/programmes?programme=${encodeURIComponent(item.option || `${item.name} programme`)}#register`}
      >
        Enquire about {item.name}
      </Link>
    </article>
  )
}
