import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
	slug: 'users',
	admin: {
		useAsTitle: 'username',
	},
	auth: true,
	versions: {
		drafts: false,
	},
	fields: [
		// Email added by default
		// Add more fields as needed
		{
			name: 'username',
			type: 'text',
			// required: true,
			label: {
				en: 'Username',
				ru: 'Никнейм',
			},
		},
	],
}
