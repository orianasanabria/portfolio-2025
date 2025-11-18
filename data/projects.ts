export type Project = {
	slug: string
	title: string
	url?: string
	years: string
	summary: string
	cover: string
	disciplines: string[]
	sectors: string[]
	client?: string
	content: string
}
export const projects: Project[] = [
	{
		slug: "vans-filter-navigator",
		title: "Filter Navigator — Vans",
		years: "2025",
		client: "Vans",
		summary:
			"High-speed inline filter boosting conversions and making product discovery instant.",
		cover: "/images/filter-navigator.jpg",
		disciplines: ["Engineering"],
		sectors: ["Retail", "Corporate"],
		content: `
## Overview
Vans Chile needed a way for users to navigate large shoe collections without friction.

The project resulted in a 150% increase in conversion, a 30% increase in session duration, and significantly higher user engagement.

---

## What I Built
I designed and implemented a dynamic filter navigation system using React, TypeScript, GraphQL and SCSS.

Key capabilities include:

- A sticky, inline filter bar that remains accessible during scroll  
- Horizontal free-scroll and controlled slider steps  
- A scalable architecture supporting any filter specification  
- Optimized GraphQL queries for low-latency filtering  
- A branded UI consistent with Vans’ design language  

---

## Outcome
The system made product discovery faster and more intuitive, and it became reusable across multiple collections while remaining scalable for future needs.
    `,
	},

	{
		slug: "crocs-variant-selector",
		title: "Variant Selector — Crocs",
		years: "2025",
		client: "Crocs",
		summary:
			"Smart SKU selector that streamlines variants, syncs ordering, and surfaces discounts.",
		cover: "/images/variant-selector.jpg",
		disciplines: ["Engineering"],
		sectors: ["Retail", "Corporate"],
		content: `
## Overview
Crocs needed a unified way to group product variants across colors and styles. Their existing SKU setup was inconsistent and created decision friction for users.

---

## What I Built
I created a variant selector component built with React, TypeScript, GraphQL, VTEX IO, and SCSS.

It includes:

- SKU grouping across styles and colorways  
- A priority ordering system controlled by the client  
- Cross-color consistency to maintain variant order across all pages  
- Automatic discount tags when a variant is on sale  
- Real-time, responsive state handling via GraphQL  

---

## Outcome
The selector made variant exploration more intuitive and reduced confusion, contributing to smoother product selection and improved user flow.
    `,
	},

	{
		slug: "spotify-profile",
		title: "Spotify Profile",
		url: "https://spotify-profile-bay.vercel.app",
    client: "Self-initiated",
		years: "2023",
		summary: "Dashboard that visualizes real-time Spotify listening stats.",
		cover: "/images/spotify-profile.jpg",
		disciplines: ["Engineering, UI Design"],
		sectors: ["Independent"],
		content: `
## Overview
A personal project to explore API integrations and data visualization. The app connects to the Spotify Web API and displays real-time listening stats.

---

## Features
- Top artists, top tracks, genres, and playback history  
- Authentication flow with access tokens  
- Clean UI built with SCSS and React  
- Smooth animations for transitions  

---

## Role
Full design + engineering across API integration, UI, and deployment.
    `,
	},

	{
		slug: "visum-shop",
		title: "Visum Shop",
		url: "https://visumshop.web.app",
    client: "Self-initiated",
		years: "2021",
		summary: "End-to-end tech ecommerce prototype built with Vue and Firebase.",
		cover: "/images/visum.png",
		disciplines: ["Engineering", "UI Design"],
		sectors: ["Independent"],
		content: `
## Overview
Visum is a personal ecommerce concept focused on technology products. Built to explore the full lifecycle of product development and architecture.

---

## What I Built
Using Vue, Firebase, SCSS, and Bootstrap, I developed:

- A responsive catalog and product page system  
- Firebase authentication and data storage  
- A functional cart + checkout flow  
- Reusable, scalable UI components  
- Custom styling with SCSS and utility-driven layout decisions  

---

## Purpose
This project helped me deepen my understanding of fullstack flows, state management, and scalable component architecture.
    `,
	},
]
