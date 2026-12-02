import type { Dictionary } from '@/i18n/config'

type Props = {
	dict: Dictionary
}

export default function ContactsFormSkeleton({ dict }: Props) {
	return (
		<div
			className="contact-card reveal is-visible skeleton"
			style={{ '--revealDelay': '160ms' } as React.CSSProperties}
		>
			<h3>{dict.skeleton.title}</h3>
			<form className="form" data-contact-form>
				<div className="form__row">
					<div>
						<label htmlFor="name">{dict.skeleton.name}</label>
						<input
							id="name"
							name="name"
							type="text"
							placeholder={dict.skeleton.namePlaceholder}
							required
						/>
					</div>
					<div>
						<label htmlFor="email">{dict.skeleton.email}</label>
						<input
							id="email"
							name="email"
							type="email"
							placeholder={dict.skeleton.emailPlaceholder}
							required
						/>
					</div>
				</div>
				<div>
					<label htmlFor="message">{dict.skeleton.message}</label>
					<textarea
						id="message"
						name="message"
						placeholder={dict.skeleton.messagePlaceholder}
						required
						defaultValue={''}
					/>
				</div>
				<button className="btn btn--primary btn--lg" type="submit">
					{dict.skeleton.submit}
				</button>
			</form>
		</div>
	)
}
