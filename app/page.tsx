import Link from "next/link"
import Image from "next/image"
import { projects } from "@/data/projects"
import {
  IconCategory,
  IconBrandLinkedin,
  IconBrandGithub,
} from "@tabler/icons-react"

import ProjectCard from "@/components/ProjectCard"
import NavTrigger from "@/components/NavTrigger"
import s from "@/styles/pages/Home.module.scss"

export default function HomePage() {
  const featuredProjects = projects.slice(0, 2)
  const moreProjects = projects.slice(2, 6)

  return (
    <div className={s.container}>
      <aside className={s.aside}>
        <div className={s.animated_text}>
          <p>
            Hola! I'm Oriana. I'm a Software Developer based in Santiago, Chile.
          </p>
          <p>
            I'm currently a Front End Developer at Corebiz, where I build high-performance digital products for global brands.
          </p>
          <p>
            With 5+ years of experience across frontend, backend, and UI design, I thrive in the space where engineering and design meet — translating ideas into functional, intuitive user experiences.
          </p>
          <p>
            Say hi → <a href="mailto:orianasanabria2@gmail.com">orianasanabria2@gmail.com</a>
          </p>
        </div>

        <nav className={`${s.navigation} delayed_fade_in`}>
          <NavTrigger>
            <Link href="/work" className={s.button} rel="noopener noreferrer">
              <IconCategory stroke={2} />
              Work
            </Link>
          </NavTrigger>
          <a
            href="http://github.com/orianasanabria"
            className={s.button}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconBrandGithub stroke={2} />
            Github
          </a>
          <a
            href="https://www.linkedin.com/in/orianasanabria/"
            className={s.button}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconBrandLinkedin stroke={2} />
            Linkedin
          </a>
        </nav>
      </aside>

      <section className={`${s.featured} delayed_fade_in`}>
        {featuredProjects.map((p) => (
          <ProjectCard key={p.slug} project={p} blurredStyle={true} />
        ))}

        {moreProjects.length > 0 && (
          <NavTrigger>
            <Link href="/work" className={s.more_projects}>
              {moreProjects.map((p) => (
                <div className={s.image}>
                  <Image
                    src={p.cover}
                    alt={p.title}
                    fill
                  />
                </div>
              ))}
              <button className={s.button}>View More</button>
            </Link>
          </NavTrigger>
        )}
      </section>
    </div>
  )
}
