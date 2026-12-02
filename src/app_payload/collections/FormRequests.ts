import type { CollectionConfig } from 'payload'

export const FormRequests: CollectionConfig = {
	slug: 'form-requests',
	admin: {
		useAsTitle: 'formTitle',
		group: 'Forms',
	},
	versions: {
		drafts: true,
		maxPerDoc: 3,
	},
	fields: [
		{
			name: 'isNew',
			type: 'checkbox',
			defaultValue: true,
			// admin: {
			// 	hidden: true,
			// },
		},
		{
			name: 'formTitle',
			type: 'text',
			// localized: true,
			required: true,
		},
		{
			name: 'formData',
			type: 'textarea',
			admin: {
				readOnly: true,
			},
		},
		{
			name: 'formDataJSON',
			type: 'json',
			admin: {
				readOnly: true,
			},
		},
	],
}
