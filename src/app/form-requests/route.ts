import config from '@payload-config'
import { getPayload } from 'payload'
import { NextResponse } from 'next/server'
import { validateRequestOrigin } from '@/validation/csrf'
import { validateRateLimit } from '@/validation/rate-limit'

type FormValue = string | string[] | boolean
type FormValues = Record<string, FormValue>

type SubmissionBody = {
	formId?: number | string
	locale?: string
	values?: FormValues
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

		return NextResponse.json({ success: true, id: formRequest.id })
	} catch (error) {
		console.error('Form submission error:', error)
		return NextResponse.json({ error: 'Failed to submit form' }, { status: 500 })
	}
}
