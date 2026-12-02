'use client'

import type { Dictionary, Locale } from '@/i18n/config'
import type { Form } from '@/payload-types'
import { useMemo, useState, type CSSProperties } from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'

type Props = {
	form: Form | null
	locale: Locale
	dict: Dictionary
}

type FormValue = string | string[] | boolean
type FormValues = Record<string, FormValue>

type SubmitStatus = {
	type: 'success' | 'loading' | 'error'
	message?: string
} | null

type ErrorResponse = {
	error?: string | { message?: string }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactsForm({ form, locale, dict }: Props) {
	const fields = form?.fields ?? []
	const { title, submitUrl, successMessage, errorMessage } = form ?? {}
	const messages = dict.contacts.form

	const defaultValues = useMemo(
		() =>
			fields.reduce<FormValues>((values, field) => {
				if (field.blockType === 'formCheckboxes') {
					values[field.name] =
						field.items?.filter((item) => item.isChecked).map((item) => item.value) ?? []
				} else if (field.blockType === 'formAgree') {
					values[field.name] = false
				} else if (field.blockType !== 'formSubmit') {
					values[field.name] = ''
				}

				return values
			}, {}),
		[fields],
	)

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<FormValues>({
		defaultValues,
		mode: 'onTouched',
	})

	const [status, setStatus] = useState<SubmitStatus>(null)

	const onSubmit: SubmitHandler<FormValues> = async (values) => {
		// setStatus(null)
		setStatus({ type: 'loading' })

		if (!submitUrl) {
			setStatus({ type: 'error', message: errorMessage || messages.submitError })
			return
		}

		let errorText = errorMessage || messages.submitError

		try {
			const response = await fetch(submitUrl, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					formId: form?.id,
					locale,
					values,
				}),
			})

			const data = (await response.json().catch(() => null)) as ErrorResponse | null

			if (!response.ok) {
				const serverMessage = typeof data?.error === 'string' ? data.error : data?.error?.message

				if (serverMessage) {
					errorText = serverMessage
				}

				throw new Error(errorText)
			}

			setStatus({ type: 'success', message: successMessage || messages.success })
			reset()
		} catch {
			setStatus({ type: 'error', message: errorText })
		}
	}

	if (!form) {
		return null
	}

	const getFieldError = (name: string) => {
		const error = errors[name]
		return typeof error?.message === 'string' ? error.message : null
	}

	return (
		<div className="contact-card reveal" style={{ '--revealDelay': '160ms' } as CSSProperties}>
			<h3>{title}</h3>
			<form
				className={`form ${status?.type === 'loading' ? 'is-pending' : ''}`}
				onSubmit={handleSubmit(onSubmit)}
				noValidate
			>
				{fields.map((field, index) => {
					switch (field.blockType) {
						case 'formInput':
							return (
								<div key={field.id ?? index}>
									<label htmlFor={field.name}>{field.label}</label>
									<input
										id={field.name}
										type={field.type}
										placeholder={field.placeholder ?? undefined}
										{...register(field.name, {
											required: field.isRequired ? messages.required : false,
											...(field.type === 'email'
												? {
														pattern: {
															value: EMAIL_PATTERN,
															message: messages.email,
														},
													}
												: {}),
										})}
										aria-invalid={Boolean(errors[field.name])}
									/>
									{getFieldError(field.name) && (
										<p className="form__error">{getFieldError(field.name)}</p>
									)}
								</div>
							)
						case 'formTextarea':
							return (
								<div key={field.id ?? index}>
									<label htmlFor={field.name}>{field.label}</label>
									<textarea
										id={field.name}
										placeholder={field.placeholder ?? undefined}
										{...register(field.name, {
											required: field.isRequired ? messages.required : false,
										})}
										aria-invalid={Boolean(errors[field.name])}
									/>
									{getFieldError(field.name) && (
										<p className="form__error">{getFieldError(field.name)}</p>
									)}
								</div>
							)
						case 'formSelect':
							return (
								<div key={field.id ?? index}>
									<label htmlFor={field.name}>{field.label}</label>
									<select
										id={field.name}
										{...register(field.name, {
											required: field.isRequired ? messages.required : false,
										})}
										aria-invalid={Boolean(errors[field.name])}
									>
										<option value="">{field.placeholder || field.label}</option>
										{field.options?.map((option) => (
											<option key={option.value} value={option.value}>
												{option.label}
											</option>
										))}
									</select>
									{getFieldError(field.name) && (
										<p className="form__error">{getFieldError(field.name)}</p>
									)}
								</div>
							)
						case 'formCheckboxes':
							return (
								<fieldset key={field.id ?? index} className="form__checkboxes">
									<legend>{field.label}</legend>
									{field.items?.map((item) => (
										<label key={item.value}>
											<input type="checkbox" value={item.value} {...register(field.name)} />
											{item.label}
										</label>
									))}
									{getFieldError(field.name) && (
										<p className="form__error">{getFieldError(field.name)}</p>
									)}
								</fieldset>
							)
						case 'formAgree':
							return (
								<div key={field.id ?? index}>
									<label className="form__agree">
										<input
											type="checkbox"
											{...register(field.name, {
												required: messages.required,
											})}
											aria-invalid={Boolean(errors[field.name])}
										/>
										{field.label}
									</label>
									{getFieldError(field.name) && (
										<p className="form__error">{getFieldError(field.name)}</p>
									)}
								</div>
							)
						case 'formSubmit':
							return (
								<button
									key={field.id ?? index}
									className="btn btn--primary btn--lg"
									type="submit"
									disabled={isSubmitting}
								>
									{isSubmitting ? messages.sending : field.label}
								</button>
							)
						default:
							return null
					}
				})}

				{status && (
					<p
						className={`form__status form__status--${status.type}`}
						role={status.type === 'error' ? 'alert' : 'status'}
						aria-live="polite"
					>
						{status.message}
					</p>
				)}
			</form>
		</div>
	)
}
