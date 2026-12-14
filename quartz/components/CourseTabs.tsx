import { pathToRoot } from "../util/path"
import { QuartzComponent } from "./types"

const CourseTabs: QuartzComponent = ({ fileData }) => {
  const slug = fileData.slug!
  const root = pathToRoot(slug)
  return (
    <nav class="course-tabs" aria-label="Разделы курса">
      <a
        href={root + "/"}
        aria-current={slug === "index" ? "page" : slug.startsWith("lekcii/") ? "true" : undefined}
      >
        Лекции
      </a>
      <a href={root + "/exercises"} aria-current={slug === "exercises" ? "page" : undefined}>
        Упражнения
      </a>
    </nav>
  )
}

CourseTabs.css = `
.course-tabs {
  display: flex;
  gap: 1.4rem;
  width: 100%;
  border-bottom: 1px solid var(--lightgray);
}
.course-tabs a {
  padding: .65rem .15rem;
  color: var(--darkgray);
  border-bottom: 3px solid transparent;
}
.course-tabs a[aria-current], .course-tabs a:hover {
  color: var(--secondary);
  border-color: currentColor;
}
`

export default CourseTabs
