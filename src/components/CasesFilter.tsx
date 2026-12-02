'use client'

import { useRef, useState, type CSSProperties, type ReactNode } from 'react'

type Category = {
	id: number | string
	slug: string
	title: string
}

type Props = {
	categories: Category[]
	allLabel: string
	children: ReactNode
}

export default function CasesFilter({ categories, allLabel, children }: Props) {
	const gridRef = useRef<HTMLDivElement>(null)
	const [activeFilter, setActiveFilter] = useState('all')

	const handleFilter = (filter: string) => {
		setActiveFilter(filter)

		gridRef.current?.querySelectorAll<HTMLElement>('.portfolio-item').forEach((item) => {
			const isVisible = filter === 'all' || item.dataset.category === filter
			item.classList.toggle('is-hidden', !isVisible)
		})
	}

	return (
		<>
			<div
				className="filter reveal is-visible"
				style={{ '--reveal-delay': '140ms' } as CSSProperties}
			>
				<button
					type="button"
					className={`filter__btn${activeFilter === 'all' ? ' is-active' : ''}`}
					onClick={() => handleFilter('all')}
				>
					{allLabel}
				</button>
				{categories.map((category) => (
					<button
						key={category.id}
						type="button"
						className={`filter__btn${activeFilter === category.slug ? ' is-active' : ''}`}
						onClick={() => handleFilter(category.slug)}
					>
						{category.title}
					</button>
				))}
			</div>
			<div ref={gridRef} className="portfolio-grid">
				{children}
			</div>
		</>
	)
}
