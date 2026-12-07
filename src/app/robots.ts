import type { MetadataRoute } from 'next'

import { FRONTEND_URL } from '@/CONSTANTS'

const baseUrl = FRONTEND_URL.replace(/\/$/, '')

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{
				userAgent: '*',
				allow: '/',
				disallow: [
					'/admin', // Payload CMS
					'/api', // API Payload
					'/form-requests', // endpoint формы
					'/my-route',
				],
			},
		],
		sitemap: `${baseUrl}/sitemap.xml`,
		host: baseUrl,
	}
}
