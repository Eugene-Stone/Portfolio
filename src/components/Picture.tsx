import { BACKEND_URL } from '@/CONSTANTS'
import { imageSrcSet } from '@/utils/imageSrcSet'
import { Media } from '@/payload-types'
import Image from 'next/image'
import { imageObj, NormalizedMedia } from '@/utils/imageNormalize'

type Props = {
	className?: string
	image: NormalizedMedia
	sizes?: string
	alt?: string
	priority?: boolean
	width?: number
	height?: number
	onClick?: () => void // Добавляем опциональный обработчик
	onMouseEnter?: () => void // Добавляем опциональный обработчик
}
export default function Picture({
	className,
	image,
	sizes,
	alt,
	width,
	height,
	priority,
	onClick,
	onMouseEnter,
}: Props) {
	const { srcSetArray, srcSetString } = imageSrcSet(image)
	const isWebp = srcSetArray.length > 0 && srcSetArray.every(({ mimeType }) => mimeType === 'image/webp')

	// sizes="
	// 	(min-width: 1200px) 550px,
	// 	(min-width: 992px) 450px,
	// 	(min-width: 768px) 350px,
	// 	100vw
	// "

	return (
		<picture className={className} onClick={onClick} onMouseEnter={onMouseEnter}>
			{srcSetString && sizes && (
				<source srcSet={srcSetString} sizes={sizes} type={isWebp ? 'image/webp' : undefined} />
			)}

			{priority ? (
				<Image
					src={image.url ? image.url : ''}
					alt={alt ? alt : image.alt || ''}
					width={width ? width : image.width}
					height={height ? height : image.height}
					priority
					fetchPriority="high"
				/>
			) : (
				<Image
					src={image.url ? image.url : ''}
					alt={alt ? alt : image.alt || ''}
					width={width ? width : image.width}
					height={height ? height : image.height}
				/>
			)}
		</picture>
	)
}
