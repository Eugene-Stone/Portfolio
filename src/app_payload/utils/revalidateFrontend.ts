import { revalidatePath } from 'next/cache'

/**
 * Сбрасывает кэш всех страниц фронтенда после изменения контента в Payload.
 * Вызывается из afterChange/afterDelete хуков коллекций и глобалов.
 */
export function revalidateFrontend() {
	try {
		// Инвалидирует всё дерево страниц под root layout (весь сайт).
		revalidatePath('/', 'layout')
	} catch (error) {
		// revalidatePath доступен только внутри Next-запроса.
		// В сидах/CLI-скриптах контекста нет — не роняем операцию.
		console.warn('[revalidate] skipped:', error)
	}
}
