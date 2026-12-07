// import { Media } from '@/payload-types'
import { NormalizedMedia } from './imageNormalize'

type Sizes = NonNullable<NormalizedMedia['sizes']>
type Size = NonNullable<Sizes[keyof Sizes]>

export function imageSrcSet(image?: NormalizedMedia | null) {
	if (!image?.sizes) {
		return {
			srcSetArray: [],
			srcSetString: '',
		}
	}

	const srcSetArray = (Object.entries(image.sizes) as [keyof Sizes, Size][])
		.flatMap(([type, value]) => {
			const { url, width } = value

			return typeof url === 'string' && typeof width === 'number'
				? [{ type, ...value, url, width }]
				: []
		})
		.sort((a, b) => b.width - a.width)

	const srcSetString = srcSetArray.map((format) => `${format.url} ${format.width}w`).join(', ')

	return { srcSetArray, srcSetString }
}
