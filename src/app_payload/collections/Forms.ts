import type { CollectionConfig } from 'payload'

import { formBlocks } from '@/app_payload/blocks/FormFields'
import { slugField } from '../fields/slugField'
import { revalidateFrontend } from '../utils/revalidateFrontend'

const collectionName = 'forms'
const slugSourceField = 'title'

export const Forms: CollectionConfig = {
	slug: 'forms',
	admin: {
		useAsTitle: 'title',
		group: 'Forms',
	},
	access: {
		read: () => true,
		// create: () => true,
		// update: () => true,
		// delete: () => true,
		// delete: hasRole(['superAdmin', 'admin', 'editor']),
	},

	versions: {
		drafts: true,
		maxPerDoc: 3,
	},

	fields: [
		{
			type: 'row',
			fields: [
				{
					name: 'title',
					type: 'text',
					localized: true,
					required: true,
					// admin: {
					// 	width: '50%',
					// },
				},
				slugField(slugSourceField, collectionName),
				// InfoField('Поле slug повинно бути однаковим для всіх локалей.'),
			],
		},

		{
			name: 'submitUrl',
			type: 'text',
			required: true,
		},
		{
			name: 'successMessage',
			type: 'text',
			localized: true,
			// required: true,
		},
		{
			name: 'errorMessage',
			type: 'text',
			localized: true,
			// required: true,
		},
		{
			name: 'fields',
			type: 'blocks',
			blocks: formBlocks,
		},
	],

	hooks: {
		afterChange: [revalidateFrontend],
		afterDelete: [revalidateFrontend],
	},
}
