import type { CollectionConfig } from 'payload'
import { revalidateFrontend } from '../utils/revalidateFrontend'

function formatFilenameToAlt(filename: string): string {
	// Убираем расширение файла и приводим дефисы/подчёркивания к пробелам
	const withoutExtension = filename.replace(/\.[^/.]+$/, '')
	return withoutExtension.replace(/[-_]+/g, ' ').trim()
}

export const Media: CollectionConfig = {
	slug: 'media',
	access: {
		read: () => true,
	},
	fields: [
		{
			name: 'alt',
			type: 'text',
			defaultValue: 'Image',
			required: true,
		},
		{
			name: 'capture',
			type: 'text',
		},
	],
	// upload: true,
	upload: {
		imageSizes: [
			// {
			// 	name: 'tiny',
			// 	width: 200,
			// },
			{
				name: 'thumbnail',
				width: 320,
			},
			{
				name: 'xsmall',
				width: 420,
			},
			{
				name: 'small',
				width: 700,
			},
			{
				name: 'medium',
				width: 1000,
			},
			{
				name: 'large',
				width: 1400,
			},
			{
				name: 'xlarge',
				width: 1920,
			},
		],
	},
	hooks: {
		beforeChange: [
			({ data, req, originalDoc, operation }) => {
				// Если пользователь уже ввёл alt вручную — не перезаписываем
				if (data.alt && data.alt.trim().length > 0) {
					return data
				}

				const uploadedFilename =
					req.file?.name ||
					data.filename ||
					(operation === 'update' ? originalDoc?.filename : undefined)

				if (uploadedFilename) {
					data.alt = formatFilenameToAlt(uploadedFilename)
				}

				return data
			},
		],
		afterChange: [revalidateFrontend],
		afterDelete: [revalidateFrontend],

		// если размер не был создан, соответствующий ключ исчезнет из sizes.
		afterRead: [
			({ doc }) => {
				if (doc.sizes) {
					doc.sizes = Object.fromEntries(
						Object.entries(doc.sizes).filter(
							([, size]) =>
								size && typeof size === 'object' && 'url' in size && typeof size.url === 'string',
						),
					)
				}

				return doc
			},
		],
	},
}
