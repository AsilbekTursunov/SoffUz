import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from '@/components/ui/carousel'
import type { ICarouselDataType } from '@/types'

interface ICarousel<T extends ICarouselDataType> {
	title: string
	data: T[]
	cardClass?: string
	Card: React.ComponentType<T>
}

function CustomCarousel<T extends ICarouselDataType>({
	title,
	data,
	cardClass,
	Card,
}: ICarousel<T>) {
	return (
		<Carousel
			opts={{
				align: 'start',
				loop: true,
			}}
			className='w-full my-5'
		>
			<div className='flex justify-between font-poppins font-light items-center mb-5'>
				<p className='text-[25px]  text-blackPrimary'>{title}</p>
				<div className='flex gap-2'>
					<CarouselPrevious
						iconType='chevron'
						className='relative text-neutral-400  inline-block -top-1/2 left-0 bg-transparent border-0 shadow/0 -translate-y-0'
					/>
					<CarouselNext
						iconType='chevron'
						className='relative text-neutral-400 inline-block -top-1/2 right-0 bg-transparent border-0 shadow/0 -translate-y-0'
					/>
				</div>
			</div>
			<CarouselContent className=''>
				{data.map(item => (
					<CarouselItem key={item.id} className={cardClass}>
						<div className='p-0.5'>
							<Card {...item} />
						</div>
					</CarouselItem>
				))}
			</CarouselContent>
		</Carousel>
	)
}

export default CustomCarousel
