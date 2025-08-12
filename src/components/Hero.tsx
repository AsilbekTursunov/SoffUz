import { Search } from 'lucide-react'
import Button from './Button'

const Hero = () => {
	return (
		<div className='bg-whiteSecondary'>
			<div className='custom-container '>
				<div className='grid grid-cols-5 h-screen gap-4'>
					<div className=' col-span-5 lg:col-span-3 font-poppins  place-content-center space-y-4'>
						<div className='space-y-3'>
							<h1 className='text-6xl text-black font-semibold'>
								Soff.uz – raqamli xizmatlar bozori!
							</h1>
							<p className='font-light text-sm text-black'>
								Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet consequatur
								adipisci eaque facilis ex. Sequi consectetur laboriosam nam blanditiis quod?
							</p>
						</div>
						<div
							id='search-block'
							className='space-y-4 w-full lg:w-5/6 border rounded-md overflow-hidden shadow-accent'
						>
							<div className='flex items-center gap-2 w-full bg-white  p-3'>
								<Search className='text-neutral-400' />
								<input
									type='text'
									placeholder='Izlayotgan mahsulotingizni toping...'
									className='flex-1 outline-none text-sm lg:text-xl font-light text-neutral-500'
								/>
								<Button className='font-medium' btn='primary'>
									Izlash
								</Button>
							</div>
						</div>
						<div className='flex font-normal flex-wrap gap-2 items-center'>
							<p className='text-base text-black'>Mashhur:</p>
							<span className='badge'>Kurs ishlari</span>
							<span className='badge '>Biznes rejalar</span>
							<span className='badge'>Diplom ishlari</span>
							<span className='badge'>Taqdimotlar</span>
							<span className='badge'>Maqolalar</span>
						</div>
					</div>
					<div className='hidden lg:block lg:col-span-2 place-content-center'>
						<div className='w-full grid grid-cols-2 gap-3 '>
							<div className='col-span-1 relative place-content-center '>
								<img src='/images/hero-2.svg' alt='hero-2-image' className='h-[400px]' />
								<span className='absolute  size-20 rounded-full bg-greenPrimary -right-4 -top-6' />
							</div>
							<div className='col-span-1 relative place-content-center '>
								<img src='/images/hero-1.svg' alt='hero-1-image' className='h-[500px]' />
								<span className='absolute  size-14 rounded-full bg-greenPrimary -left-12 bottom-6' />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Hero
