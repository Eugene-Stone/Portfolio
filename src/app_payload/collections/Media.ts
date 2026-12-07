import type { CollectionConfig } from 'payload'
import { revalidateFrontend } from '../utils/revalidateFrontend'

// Все изображения коллекции хранятся в WebP (оригинал и каждый размер).
const webp = (quality: number) => ({
	format: 'webp' as const,
	options: { quality, alphaQuality: 100 },
})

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
		// Оригинал сохраняется в исходном формате (JPEG/PNG) как fallback для image.url.
		// Все производные размеры конвертируются в WebP — см. formatOptions ниже.
		imageSizes: [
			// {
			// 	name: 'tiny',
			// 	width: 200,
			// },
			{
				name: 'thumbnail',
				width: 320,
				formatOptions: webp(80),
			},
			{
				name: 'xsmall',
				width: 420,
				formatOptions: webp(80),
			},
			{
				name: 'small',
				width: 700,
				formatOptions: webp(82),
			},
			{
				name: 'medium',
				width: 1000,
				formatOptions: webp(82),
			},
			{
				name: 'large',
				width: 1400,
				formatOptions: webp(82),
			},
			{
				name: 'xlarge',
				width: 1920,
				formatOptions: webp(82),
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
