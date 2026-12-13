/** Map API records to the shapes the public pages already use. */

export function mapProject(project) {
  return {
    id: project.id,
    slug: project.slug,
    title: project.title,
    summary: project.summary || '',
    category: project.category,
    description: project.description || '',
    client: project.client || '',
    year: project.year || '',
    imageUrl: project.image_url || '',
    date: project.year ? String(project.year) : project.created_at,
  }
}

const courseAccents = ['blue', 'navy', 'cyan']

export function mapCourse(course, index = 0) {
  return {
    id: course.id,
    slug: course.slug,
    name: course.title,
    option: course.title,
    tagline: course.summary || '',
    description: course.description || '',
    level: course.level,
    ageGroup: course.age_group || '',
    duration: course.duration || '',
    imageUrl: course.image_url || '',
    accent: courseAccents[index % courseAccents.length],
  }
}

export function mapPost(post) {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    summary: post.excerpt || '',
    category: post.category,
    date: post.published_at || post.created_at,
    author: post.author_name || '',
    imageUrl: post.cover_url || '',
    content: post.content || '',
    sections: post.sections || [],
  }
}
