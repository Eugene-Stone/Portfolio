import { Locale } from '@/i18n/config'
import { Form } from '@/payload-types'

type Props = {
	form: Form | null
	locale: Locale
}
export default function ContactsForm({ form, locale }: Props) {
	const { title, submitUrl, errorMessage, successMessage, fields } = form ?? {}

	console.log('fields', fields)

	return (
		<div
			className="contact-card reveal is-visible"
			style={{ '--revealDelay': '160ms' } as React.CSSProperties}
		>
			<h3>{title}</h3>
			<form className="form" data-contact-form>
				{fields?.map((field, i) => {
					switch (field.blockType) {
						case 'formTextarea':
							return (
								<div>
									<label htmlFor="message">Повідомлення</label>
									<textarea
										id="message"
										name="message"
										placeholder="Опишіть задачу"
										required
										defaultValue={''}
									/>
								</div>
							)
						case 'formSubmit':
							return (
								<button className="btn btn--primary btn--lg" type="submit">
									Надіслати
								</button>
							)
						case 'formInput':
							return (
								<div>
									<label htmlFor="name">Ім'я</label>
									<input id="name" name="name" type="text" placeholder="Ваше ім'я" required />
								</div>
							)

						default:
							return null
					}
				})}

				{/* <div className="form__row">
					<div>
						<label htmlFor="name">Ім'я</label>
						<input id="name" name="name" type="text" placeholder="Ваше ім'я" required />
					</div>
					<div>
						<label htmlFor="email">Email</label>
						<input id="email" name="email" type="email" placeholder="you@example.com" required />
					</div>
				</div>
				<div>
					<label htmlFor="message">Повідомлення</label>
					<textarea
						id="message"
						name="message"
						placeholder="Опишіть задачу"
						required
						defaultValue={''}
					/>
				</div>
				<button className="btn btn--primary btn--lg" type="submit">
					Надіслати
				</button> */}
			</form>
		</div>
	)
}
