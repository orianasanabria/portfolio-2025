import Link from "next/link"
import Image from "next/image"

import type { Project } from "@/data/projects"
import s from "@/styles/components/ProjectCard.module.scss"

export default function ProjectCard({ project, blurredStyle = false }: { project: Project, blurredStyle?: boolean }) {
  return (
    <div className={`${s.project} ${blurredStyle ? s.blurred : ''}`}>
      <Link href={`/work/${project.slug}`} className={s.inner}>
        <div className={s.image}>
          <Image
            src={project.cover}
            alt={project.title}
            fill
          />
        </div>
        <div className={s.info}>
          {blurredStyle && (
            <div className={s.blur_container}>
              <div className={s.blur}></div>
              <div className={s.blur}></div>
              <div className={s.blur}></div>
              <div className={s.blur}></div>
              <div className={s.blur}></div>
              <div className={s.blur}></div>
              <div className={s.blur}></div>
              <div className={s.gradient}></div>
            </div>
          )}
          <div className={s.title}>{project.title}</div>
          <div className={s.subtitle}>{project.years}</div>
        </div>
      </Link>
    </div>
  )
}