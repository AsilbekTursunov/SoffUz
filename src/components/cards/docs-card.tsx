import type { ICarouselDataType } from '@/types'
import { Heart, ShoppingBasket } from 'lucide-react'

const DocsCard = ({ title, imgUrl, desc, price }: ICarouselDataType) => {
	return (
		<div className='w-full bg-white font-poppins border rounded-md relative overflow-hidden flex flex-col h-[319px]'>
			<Heart className='absolute top-4 right-4 size-5 text-greenPrimary' />
			<img src={imgUrl} alt={title} className='w-full h-48  object-contain' />
			<div className='p-4 space-y-2 flex-1  flex flex-col text-black font-normal justify-between'>
				<p className='text-sm font-normal line-clamp-2'>{title}</p>
				<p className='text-xs font-light '>{desc}</p>
				<div className='flex w-full jutify-between items-center'>
					<span className='flex-1 font-semibold text-lg'>
						{Number(price).toLocaleString()} so'm
					</span>
					<span className='size-6 p-1 rounded-full flex items-center justify-center border border-greenPrimary'>
						<ShoppingBasket className='text-greenPrimary ' />
					</span>
				</div>
			</div>
		</div>
	)
}

export default DocsCard
