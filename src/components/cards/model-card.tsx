import type { ICarouselDataType } from '@/types'
import { Heart, ShoppingBasket } from 'lucide-react'

const ModelCard = ({ imgUrl, title, price, fileFormats }: ICarouselDataType) => {
	return (
		<div className='w-full bg-white border rounded-md relative overflow-hidden flex flex-col '>
			<div className='absolute top-2 flex items-center w-full px-3'>
				<div className='space-x-2 flex-1'>
					{fileFormats?.map(item => (
						<span className='bg-white rounde-md p-1 text-[10px] font-medium rounded-md'>{item}</span>
					))}
				</div>
				<span className='bg-white px-1 text-black font-semibold text-xs rounded-md'>{Number(price).toLocaleString()} so'm</span>
			</div>
			<img src={imgUrl} alt={title} className='w-full h-56  object-cover' />
			<div className='p-2 space-y-2 flex-1  flex items-center text-black font-normal justify-between'>
				<p className='text-xl font-medium '>{title}</p>
				<div className='flex gap-4'>
					<Heart className=' size-5 text-greenPrimary' />
					<span className='size-6 p-1 rounded-full flex items-center justify-center border border-greenPrimary'>
						<ShoppingBasket className='text-greenPrimary ' />
					</span>
				</div>
			</div>
		</div>
	)
}

export default ModelCard
