export default function ContactsFormSkeleton() {
	return (
		<div
			className="contact-card reveal is-visible skeleton"
			style={{ '--revealDelay': '160ms' } as React.CSSProperties}
		>
			<h3>Залишити заявку</h3>
			<form className="form" data-contact-form>
				<div className="form__row">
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
				</button>
			</form>
		</div>
	)
}
