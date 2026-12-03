import { GlobalConfig } from 'payload'

import { slugField } from '@/app_payload/fields/slugField'
// import { generateSlug } from '@/app_payload/utils/slugify/generateSlug'
import { publishedAtGlobal } from '@/app_payload/utils/publishedAt'
import { generateSlugGlobal } from '../utils/slugify/generateSlug'
import { Sections } from '../blocks/Sections'
import { InfoField } from '../fields/InfoField'
import { SpaceField } from '../fields/SpaceField'
import { revalidateFrontend } from '../utils/revalidateFrontend'

const collectionName = 'home'
const slugSourceField = 'title'

export const HomePage: GlobalConfig = {
	slug: 'homePage', // required
	admin: {
		group: 'General', // либо другая кастомная группа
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
		max: 3, // для Globals (GlobalConfig) свойство называется max, а не maxPerDoc
	},

	fields: [
		{
			name: '__component',
			type: 'text',
			defaultValue: 'home',
			required: true,
			admin: {
				hidden: true,
			},
		},

		// Sidebar
		{
			type: 'group',
			admin: {
				position: 'sidebar',
			},
			fields: [
				slugField(slugSourceField, collectionName),
				InfoField('Поле slug повинно бути однаковим для всіх локалей.'),
				{
					name: 'publishedAt',
					type: 'date',
				},
				{
					name: 'infoBlock',
					type: 'ui',
					admin: {
						width: '50%',
						components: {
							Field: '/app_payload/components/CustomInfoField', // Путь к компоненту
						},
					},
				},
				SpaceField('20%', '20px'),
				// {
				// 	name: 'space',
				// 	type: 'ui',
				// 	admin: {
				// 		width: '20%',
				// 		components: {
				// 			Field: '/app_payload/components/SpaceField',
				// 		},
				// 	},
				// },
			],
		},

		// Fields
		{
			type: 'text',
			name: 'title',
			localized: true,
			required: true,
		},
		{
			name: 'sections',
			type: 'blocks',
			blocks: Sections,
		},
	],

	hooks: {
		beforeValidate: [generateSlugGlobal(slugSourceField, collectionName)],
		beforeChange: [publishedAtGlobal],
		afterChange: [revalidateFrontend],
	},
}
