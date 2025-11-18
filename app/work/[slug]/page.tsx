import Image from "next/image"
import { notFound } from "next/navigation"
import { projects } from "@/data/projects"
import { IconExternalLink } from "@tabler/icons-react"
import ReactMarkdown from "react-markdown"


import s from "@/styles/pages/ProjectDetail.module.scss"

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const p = projects.find(p => p.slug === params.slug)

  if (!p) return notFound()

  return (
    <div className={s.container}>
      <div className={s.header}>
        <h1 className={s.title}>
          {p.title}
          {p.url && (
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className={s.external}
            >
              <IconExternalLink size={30} />
            </a>
          )}
        </h1>
        <p className={s.excerpt}>{p.summary}</p>

        <div className={s.image}>
          <Image
            src={p.cover}
            alt={p.title}
            fill
          />
        </div>
      </div>

      <div className={s.content}>
        <div className={s.description}>
          <ReactMarkdown>{p.content}</ReactMarkdown>
        </div>

        <div className={s.details}>
          <div className={s.item}>
            <h3>When</h3>
            <p>{p.years}</p>
          </div>
          <div className={s.item}>
            <h3>For</h3>
            <p>{p.client}</p>
          </div>
          <div className={s.item}>
            <h3>Sector</h3>
            <p>{p.sectors.join(", ")}</p>
          </div>
          <div className={s.item}>
            <h3>Discipline</h3>
            <p>{p.disciplines.join(", ")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
