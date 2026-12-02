import { getGlobalData, getPageData } from '@/api/api-server'
import { PropsSection } from '@/TYPES'
import ContactsForm from './ContactsForm'

export default async function Contacts({ locale, dict, data }: PropsSection<'contacts'>) {
	const { title, description, id_anchor } = data

	const generalData = await getGlobalData('generalData', locale)
	const { contactsList, footer } = generalData

	const form = await getPageData('forms', 'contact-form', locale)

	return (
		<section className="contacts" style={{ paddingTop: 0 }} id={id_anchor || undefined}>
			<div className="container">
				<div className="page-hero">
					<h1 className="page-hero__title reveal is-visible">{title}</h1>
					<p
						className="page-hero__text reveal is-visible"
						style={{ '--revealDelay': '80ms' } as React.CSSProperties}
					>
						{description}
					</p>
				</div>

				<div className="contacts-grid">
					<div>
						{contactsList && (
							<div className="contact-card reveal is-visible">
								<h3>{dict.contacts.direct}</h3>
								<ul className="contact-list">
									{contactsList.map((item, i) => {
										const title = item.text ? item.text : ''
										const url = item.url ? item.url : ''

										return (
											<li key={i}>
												{title}:{' '}
												<a target="_blank" rel="noopener" href={url}>
													{url}
												</a>
											</li>
										)
									})}
								</ul>
							</div>
						)}

						<div
							className="contact-card reveal is-visible"
							style={{ '--revealDelay': '100ms' } as React.CSSProperties}
						>
							<h3>{dict.contacts.location}</h3>
							<p>{footer.copyrightRight}</p>
						</div>
					</div>
					<ContactsForm form={form} locale={locale} dict={dict} />
				</div>
			</div>
		</section>
	)
}
