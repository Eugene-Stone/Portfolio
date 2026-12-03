import config from '@payload-config'
import { getPayload } from 'payload'
import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { validateRequestOrigin } from '@/validation/csrf'
import { validateRateLimit } from '@/validation/rate-limit'

type FormValue = string | string[] | boolean
type FormValues = Record<string, FormValue>

type SubmissionBody = {
	formId?: number | string
	locale?: string
	values?: FormValues
}

function formatTelegramMessage(title: string, locale: string, values: FormValues) {
	const lines = [
		`Новая заявка: ${title}`,
		`Язык: ${locale}`,
		'',
		...Object.entries(values).map(([name, value]) => {
			const displayValue = Array.isArray(value) ? value.join(', ') : value ? String(value) : '—'
			return `${name}: ${displayValue}`
		}),
	]

	return lines.join('\n').slice(0, 4000)
}

function formatEmailMessage(title: string, locale: string, values: FormValues) {
	const lines = [
		`Новая заявка: ${title}`,
		`Язык: ${locale}`,
		'',
		...Object.entries(values).map(([name, value]) => {
			const displayValue = Array.isArray(value) ? value.join(', ') : value ? String(value) : '—'
			return `${name}: ${displayValue}`
		}),
	]

	return lines.join('\n')
}

async function sendSmtpEmail(subject: string, text: string) {
	const host = process.env.SMTP_HOST
	const port = Number(process.env.SMTP_PORT || 587)
	const username = process.env.SMTP_USERNAME
	const password = process.env.SMTP_PASSWORD
	const from = process.env.SMTP_FROM
	const to = process.env.SMTP_TO

	if (![host, username, password, from, to].every(Boolean)) return 'not-configured' as const

	try {
		const transporter = nodemailer.createTransport({
			host,
			port,
			secure: port === 465,
			auth: { user: username, pass: password },
		})

		await transporter.sendMail({ from, to, subject, text })
		return 'sent' as const
	} catch (error) {
		console.error('SMTP email notification failed:', error)
		return 'failed' as const
	}
}

export async function POST(request: Request) {
	const originError = validateRequestOrigin(request)
	if (originError) return originError

	const rateLimitError = validateRateLimit(request, {
		name: 'form-request',
		limit: 10,
		windowMs: 15 * 60 * 1000,
	})
	if (rateLimitError) return rateLimitError

	try {
		const body = (await request.json()) as SubmissionBody
		const formId = Number(body.formId)
		const values = body.values
		const locale = body.locale === 'en' ? 'en' : 'uk'

		if (
			!Number.isFinite(formId) ||
			!values ||
			typeof values !== 'object' ||
			Array.isArray(values)
		) {
			return NextResponse.json({ error: 'Invalid form data' }, { status: 400 })
		}

		const payload = await getPayload({ config: await config })

		const form = await payload.findByID({
			collection: 'forms',
			id: formId,
			locale,
			depth: 0,
			overrideAccess: true,
			disableErrors: true,
		})

		if (!form) {
			return NextResponse.json({ error: 'Form not found' }, { status: 404 })
		}

		const missingField = form.fields?.find((field) => {
			if (field.blockType === 'formSubmit') return false

			const isRequired =
				field.blockType === 'formAgree' ? true : 'isRequired' in field ? field.isRequired : false

			if (!isRequired) return false

			const value = values[field.name]

			return (
				value === undefined ||
				value === null ||
				value === '' ||
				value === false ||
				(Array.isArray(value) && value.length === 0)
			)
		})

		if (missingField) {
			return NextResponse.json({ error: 'Required fields are missing' }, { status: 400 })
		}

		const formRequest = await payload.create({
			collection: 'form-requests',
			locale,
			draft: false,
			data: {
				formTitle: form.title,
				formData: JSON.stringify(values, null, 2),
				formDataJSON: values,
				_status: 'published',
			},
			overrideAccess: true,
		})

		const botToken = process.env.TELEGRAM_BOT_TOKEN
		const chatId = process.env.TELEGRAM_CHAT_ID

		if (botToken && chatId) {
			const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					chat_id: chatId,
					text: formatTelegramMessage(form.title, locale, values),
				}),
				cache: 'no-store',
			})

			if (!telegramResponse.ok) {
				console.error('Telegram notification failed:', await telegramResponse.text())
				return NextResponse.json({ error: 'Failed to send Telegram notification' }, { status: 502 })
			}
		} else {
			console.info(
				'Telegram notification skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured',
			)
		}

		const emailStatus = await sendSmtpEmail(
			`Новая заявка: ${form.title}`,
			formatEmailMessage(form.title, locale, values),
		)
		if (emailStatus === 'failed') {
			console.error('SMTP email notification failed')
			return NextResponse.json({ error: 'Failed to send email notification' }, { status: 502 })
		}
		if (emailStatus === 'not-configured') {
			console.info('SMTP email notification skipped: SMTP settings are not fully configured')
		}

		return NextResponse.json({ success: true, id: formRequest.id })
	} catch (error) {
		console.error('Form submission error:', error)
		return NextResponse.json({ error: 'Failed to submit form' }, { status: 500 })
	}
}
