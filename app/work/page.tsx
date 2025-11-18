import { projects } from "@/data/projects"

import ProjectCard from "@/components/ProjectCard"
import s from "@/styles/pages/Work.module.scss"

export default function WorkPage() {
  return (
    <div className={s.container}>
      <div className={`${s.header} delayed_fade_in`}>
        <h2 className={s.title}>Work</h2>
        <h2 className={s.years}>2021 — 2025</h2>
      </div>
      <div className={s.grid}>
        {projects.map(p => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </div>
  )
}
