import { useMemo, useState } from 'react'
import usePageMeta from '../hooks/usePageMeta'
import useApi from '../hooks/useApi'
import Media from '../components/Media'
import { CTABand, EmptyState, PageHero, Section } from '../components/ui'
import { ProjectCard } from '../components/cards'
import { projectCategories, projects as localProjects } from '../data/projects'
import { mapProject } from '../lib/content'

export default function Projects() {
  usePageMeta({
    title: 'Our Projects',
    description:
      'Robotics, electronics, software, web development and STEM projects built through DevTech Innovation and DevTech Solutions.',
  })

  const [active, setActive] = useState('all')
  const { data, loading, error } = useApi('/projects?limit=100', { auth: false })

  const projects = useMemo(
    () => (error ? localProjects : (data?.projects || []).map(mapProject)),
    [data, error],
  )

  const visible = useMemo(
    () => (active === 'all' ? projects : projects.filter((project) => project.category === active)),
    [active, projects],
  )

  return (
    <>
      <PageHero
        page="projects"
        eyebrow="Our projects"
        title="Turning Ideas Into Reality"
        subtitle="A look at the technology we build — from robotics and electronics to software and web development."
        media={<Media kind="robot" label="DevTech project work" />}
      />

      <Section>
        <div className="filters" role="group" aria-label="Filter projects by category">
          {projectCategories.map((category) => (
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

        <p className="result-count">
          {visible.length} {visible.length === 1 ? 'project' : 'projects'}
        </p>

        {loading ? (
          <p className="section-text">Loading projects…</p>
        ) : visible.length > 0 ? (
          <div className="project-grid">
            {visible.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon="rocket"
            title={projects.length === 0 ? 'Project showcase in preparation' : 'No projects in this category yet'}
            text={
              projects.length === 0
                ? 'We publish projects once their details are confirmed. Tell us what you would like to build.'
                : 'Nothing here yet. Try another category, or tell us about your project.'
            }
            action={{ to: '/contact', label: 'Discuss a project' }}
          />
        )}
      </Section>

      <CTABand
        title="Have a project in mind?"
        text="Describe the problem you want to solve and we will suggest a practical way to prototype or build it."
        primary={{ to: '/contact', label: 'Start a Conversation' }}
        secondary={{ to: '/services', label: 'Explore Services' }}
      />
    </>
  )
}
