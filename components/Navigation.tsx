"use client"

import Link from "next/link"
import {
  IconHome,
  IconCategory,
  IconBrandLinkedin,
  IconBrandGithub,
} from "@tabler/icons-react"

import s from "@/styles/components/Navigation.module.scss"
import { useUI } from "lib/ui"

export default function Navigation() {
  const { navActive } = useUI()

  return (
    <nav
      className={`${s.container} ${navActive ? s.active : s.inactive} delayed_fade_in`}
    >
      <div className={s.first_tab}>
        <div className={s.wrapper_x}>
          <div className={s.wrapper_y}>
            <Link href="/" rel="noopener noreferrer" className={s.link}>
              <IconHome stroke={2} />
            </Link>
          </div>
        </div>
      </div>
      <div className={s.second_tab}>
        <div className={s.wrapper_x}>
          <div className={s.wrapper_y}>
            <Link href="/work" rel="noopener noreferrer" className={s.link}>
              <IconCategory stroke={2} />
            </Link>
          </div>
        </div>
      </div>
      <div className={s.third_tab}>
        <div className={s.wrapper_x}>
          <div className={s.wrapper_y}>
            <a
              href="http://github.com/orianasanabria"
              target="_blank"
              rel="noopener noreferrer"
              className={s.link}
            >
              <IconBrandGithub stroke={2} />
            </a>
          </div>
        </div>
      </div>
      <div className={s.fourth_tab}>
        <div className={s.wrapper_x}>
          <div className={s.wrapper_y}>
            <a
              href="https://www.linkedin.com/in/orianasanabria/"
              target="_blank"
              rel="noopener noreferrer"
              className={s.link}
            >
              <IconBrandLinkedin stroke={2} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
