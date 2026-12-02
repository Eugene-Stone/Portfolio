'use client'

import { useEffect } from 'react'

export default function RevealObserver() {
	useEffect(() => {
		const revealItems = new Set<Element>()
		const supportsIntersectionObserver = 'IntersectionObserver' in window
		let observer: IntersectionObserver | null = null

		const reveal = (element: Element) => {
			if (!element.matches('.reveal') || element.classList.contains('is-visible')) return

			if (!supportsIntersectionObserver) {
				element.classList.add('is-visible')
				return
			}

			revealItems.add(element)
			observer?.observe(element)
		}

		if (supportsIntersectionObserver) {
			observer = new IntersectionObserver(
				(entries) => {
					entries.forEach((entry) => {
						if (!entry.isIntersecting) return

						entry.target.classList.add('is-visible')
						observer?.unobserve(entry.target)
						revealItems.delete(entry.target)
					})
				},
				{ threshold: 0.12 },
			)
		}

		const scan = (root: ParentNode) => {
			if (root instanceof Element) reveal(root)
			root.querySelectorAll('.reveal').forEach(reveal)
		}

		scan(document)

		const mutationObserver = new MutationObserver((mutations) => {
			mutations.forEach((mutation) => {
				mutation.addedNodes.forEach((node) => {
					if (node instanceof Element) scan(node)
				})
			})
		})
		mutationObserver.observe(document.body, { childList: true, subtree: true })

		return () => {
			mutationObserver.disconnect()
			observer?.disconnect()
			revealItems.clear()
		}
	}, [])

	return null
}
