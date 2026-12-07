/**
 * Перегенерирует производные размеры изображений в WebP.
 * Оригинал сохраняется в исходном формате (JPEG/PNG) как fallback для image.url.
 *
 * Payload сам пересчитывает filename/url/mimeType/filesize/width/height
 * и все sizes_* для каждого документа, поэтому связи и id не меняются.
 *
 * Запуск (payload run не пробрасывает флаги в скрипт, поэтому — через env):
 *   npx payload run scripts/convert-media-to-webp.ts                 # обработать изображения с не-WebP размерами
 *   DRY_RUN=1 npx payload run scripts/convert-media-to-webp.ts       # только показать, что будет сделано
 *   LIMIT=1 npx payload run scripts/convert-media-to-webp.ts         # обработать один документ
 *   PRUNE=1 npx payload run scripts/convert-media-to-webp.ts         # убрать файлы, на которые не ссылается БД
 */
import 'dotenv/config'
import fs from 'fs/promises'
import path from 'path'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const args = process.argv.slice(2)
const isTruthy = (value: string | undefined) => value === '1' || value === 'true'
const dryRun = isTruthy(process.env.DRY_RUN) || args.includes('--dry-run')
const prune = isTruthy(process.env.PRUNE) || args.includes('--prune')
const limit = Number(process.env.LIMIT) || undefined

const MEDIA_DIR = path.resolve(process.cwd(), 'media')

async function pruneOrphans(payload: Awaited<ReturnType<typeof getPayload>>) {
	const { docs } = await payload.find({
		collection: 'media',
		depth: 0,
		limit: 1000,
		pagination: false,
	})

	const referenced = new Set<string>()

	for (const doc of docs) {
		if (doc.filename) referenced.add(doc.filename)

		for (const size of Object.values(doc.sizes ?? {})) {
			if (size && typeof size === 'object' && 'filename' in size && size.filename) {
				referenced.add(size.filename)
			}
		}
	}

	const files = await fs.readdir(MEDIA_DIR)
	const orphans = files.filter((file) => !file.startsWith('.') && !referenced.has(file))

	if (orphans.length === 0) {
		console.log('Осиротевших файлов нет.')
		return
	}

	const orphanDir = path.resolve(
		process.cwd(),
		'backups',
		`media-orphans-${new Date().toISOString().replace(/[:.]/g, '-')}`,
	)

	if (dryRun) {
		console.log(`[dry-run] Будет перемещено в ${orphanDir}:`)
		for (const file of orphans) console.log(`  - ${file}`)
		return
	}

	await fs.mkdir(orphanDir, { recursive: true })
	for (const file of orphans) {
		await fs.rename(path.join(MEDIA_DIR, file), path.join(orphanDir, file))
	}

	console.log(`Перемещено осиротевших файлов: ${orphans.length} -> ${orphanDir}`)
}

async function main() {
	const payload = await getPayload({ config })

	if (prune) {
		await pruneOrphans(payload)
		await payload.destroy()
		process.exit(0)
	}

	const { docs } = await payload.find({
		collection: 'media',
		depth: 0,
		limit: 1000,
		pagination: false,
		sort: 'id',
	})

	const pending = docs
		.filter((doc) =>
			Object.values(doc.sizes ?? {}).some(
				(size) =>
					size &&
					typeof size === 'object' &&
					'mimeType' in size &&
					size.mimeType !== 'image/webp',
			),
		)
		.slice(0, limit)

	console.log(`Всего media: ${docs.length}; к конвертации: ${pending.length}`)

	let converted = 0
	const failed: Array<{ id: number; filename: string; error: string }> = []

	for (const doc of pending) {
		if (!doc.filename) {
			console.warn(`[skip] id=${doc.id}: нет filename`)
			continue
		}

		const filePath = path.join(MEDIA_DIR, doc.filename)

		try {
			await fs.access(filePath)
		} catch {
			console.error(`[miss] id=${doc.id}: файл не найден ${filePath}`)
			continue
		}

		if (dryRun) {
			console.log(`[dry-run] id=${doc.id} ${doc.filename} -> .webp`)
			continue
		}

		try {
			const updated = await payload.update({
				collection: 'media',
				id: doc.id,
				data: { alt: doc.alt },
				filePath,
			})

			const badSizes = Object.entries(updated.sizes ?? {})
				.filter(([, size]) => size && typeof size === 'object' && 'mimeType' in size)
				.filter(([, size]) => (size as { mimeType?: string }).mimeType !== 'image/webp')
				.map(([name]) => name)

			if (updated.mimeType !== 'image/webp' || badSizes.length > 0) {
				throw new Error(
					`после конвертации mimeType=${updated.mimeType}, не-WebP размеры: ${badSizes.join(', ') || 'нет'}`,
				)
			}

			converted++
			console.log(`[ok] id=${doc.id} ${doc.filename} -> ${updated.filename}`)
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error)
			failed.push({ id: doc.id, filename: doc.filename, error: message })
			console.error(`[fail] id=${doc.id} ${doc.filename}: ${message}`)
		}
	}

	console.log(`\nГотово. Конвертировано: ${converted}. Ошибок: ${failed.length}.`)

	await payload.destroy()

	if (failed.length > 0) {
		console.table(failed)
		process.exitCode = 1
	}

	process.exit(process.exitCode ?? 0)
}

await main()
