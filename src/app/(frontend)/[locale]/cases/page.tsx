import { createMetadata, getGlobalData, getPageData } from '@/api/api-server'
import { SITE_TITLE } from '@/CONSTANTS'
import { Locale } from '@/i18n/config'
import { MetaProps, PageProps } from '@/TYPES'
import { Metadata } from 'next'
import Link from 'next/link'
import type { CSSProperties } from 'react'

export async function generateMetadata({ params }: MetaProps): Promise<Metadata> {
	const { locale, slug } = await params
	// const { meta } = await getGlobalData('generalData', locale)
	const dataPage = await getGlobalData('generalData', locale)
	const meta = dataPage?.meta

	const pageTitle =
		meta?.title + ' - Cases' || meta?.ogTitle + ' - Cases' || SITE_TITLE + ' - Cases' || 'Site'
	const seo = meta || {}

	return createMetadata(pageTitle, seo, locale, slug)
}

export default async function Page({ params }: PageProps) {
	const { locale, slug = 'cases' } = await params

	return (
		<main id="main">
			<section className="page-hero">
				<div className="container">
					<h1 className="page-hero__title reveal is-visible">Проєкти</h1>
					<p
						className="page-hero__text reveal is-visible"
						style={{ '--reveal-delay': '80ms' } as CSSProperties}
					>
						Адаптивні сайти, інтернет-магазини, headless-CMS і застосунки на Next.js.
					</p>
					<div
						className="filter reveal is-visible"
						style={{ '--reveal-delay': '140ms' } as CSSProperties}
					>
						<button className="filter__btn is-active" data-filter="all">
							Усі
						</button>
						<button className="filter__btn" data-filter="fullstack">
							Fullstack
						</button>
						<button className="filter__btn" data-filter="frontend">
							Frontend
						</button>
						<button className="filter__btn" data-filter="markup">
							Верстка
						</button>
					</div>
					<div className="portfolio-grid">
						<article
							className="portfolio-item project-card reveal is-visible"
							data-category="fullstack"
						>
							<a className="project-card__media" href="project.html">
								<img
									src="https://placehold.co/720x520/eef0ff/5457f0?text=Shop"
									alt="Інтернет-магазин"
									width={720}
									height={520}
									loading="lazy"
								/>
								<span className="project-card__badge">Fullstack</span>
							</a>
							<div className="project-card__body">
								<h3 className="project-card__title">
									<a href="project.html">Інтернет-магазин</a>
								</h3>
								<p className="project-card__text">Strapi 5 + Next.js + PostgreSQL.</p>
								<ul className="tag-list">
									<li className="tag">Next.js</li>
									<li className="tag">Strapi</li>
								</ul>
							</div>
						</article>
						<article
							className="portfolio-item project-card reveal is-visible"
							data-category="frontend"
							style={{ '--reveal-delay': '80ms' } as CSSProperties}
						>
							<a className="project-card__media" href="project.html">
								<img
									src="https://placehold.co/720x520/f3efff/a855f7?text=Portal"
									alt="Портал"
									width={720}
									height={520}
									loading="lazy"
								/>
								<span className="project-card__badge">Frontend</span>
							</a>
							<div className="project-card__body">
								<h3 className="project-card__title">
									<a href="project.html">Корпоративний портал</a>
								</h3>
								<p className="project-card__text">App Router, Redux Toolkit, NextAuth.</p>
								<ul className="tag-list">
									<li className="tag">React 19</li>
									<li className="tag">NextAuth</li>
								</ul>
							</div>
						</article>
						<article
							className="portfolio-item project-card reveal is-visible"
							data-category="markup"
							style={{ '--reveal-delay': '160ms' } as CSSProperties}
						>
							<a className="project-card__media" href="project.html">
								<img
									src="https://placehold.co/720x520/eef7f0/15a34a?text=Landing"
									alt="Лендинг"
									width={720}
									height={520}
									loading="lazy"
								/>
								<span className="project-card__badge">Верстка</span>
							</a>
							<div className="project-card__body">
								<h3 className="project-card__title">
									<a href="project.html">Промо-лендинг</a>
								</h3>
								<p className="project-card__text">Адаптив, анімації, 100 Lighthouse.</p>
								<ul className="tag-list">
									<li className="tag">HTML5</li>
									<li className="tag">CSS</li>
								</ul>
							</div>
						</article>
					</div>
				</div>
			</section>
		</main>
	)
}
