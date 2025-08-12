import { data, lessons, models, services } from '@/constants'
import ServiceCard from './cards/service-card'
import CustomCarousel from './CustomCarousel'
import { CustomSelect } from './CustomSelect'
import DocsCard from './cards/docs-card'
import ModelCard from './cards/model-card'
import LessTemplateCard from './cards/less-template-card'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const Services = () => {
	return (
		<div className='custom-container font-poppins'>
			<h2 className=' text-2xl lg:text-[42px] font-medium mb-5'>Bizning Xizmatlar Katalogimiz! </h2>
			<div className='space-y-8 '>
				<div className='grid grid-cols-12 lg:grid-cols-7 gap-8 '>
					<ServiceCard
						title='Ilmiy Ishlar'
						url='/images/service-1.svg'
						className='col-span-12 md:col-span-6 lg:col-span-2'
					/>
					<ServiceCard
						title='3D moddellar va Interier dizaynlar'
						url='/images/service-5.svg'
						className='col-span-12 md:col-span-6 lg:col-span-2'
					/>
					<ServiceCard
						title='Dizayn Shablonlari'
						url='/images/service-4.svg'
						className='col-span-12   lg:col-span-3'
					/>
				</div>
				<div className='grid grid-cols-12 lg:grid-cols-7 gap-8 '>
					<ServiceCard
						title='Veb Saytlar'
						url='/images/service-2.svg'
						className='col-span-12   lg:col-span-3'
					/>
					<ServiceCard
						title='Ilmiy Ishlar'
						url='/images/service-3.svg'
						className='col-span-12 md:col-span-6 lg:col-span-2'
					/>
					<ServiceCard
						title='3D moddellar va Interier dizaynlar'
						url='/images/service-1.svg'
						className='col-span-12 md:col-span-6 lg:col-span-2'
					/>
				</div>
			</div>
			{/* Haftalik sotuvchilar mualliflar mahsulotlar  */}
			<div className='grid grid-cols-6 gap-5 mt-10'>
				<div className='col-span-6 md:col-span-3 lg:col-span-2'>
					<div className='flex gap-2 font-bold text-xl items-center mb-5'>
						<CustomSelect title='Haftaning' values={['3d', 'Document', 'Letters']} />
						<p className=' md:text-lg xl:text-xl text-blackSecondary'>faol sotuvlari</p>
					</div>
					<div className='space-y-5'>
						{Array.from({ length: 5 }).map((_, index) => (
							<div
								key={index}
								className='bg-white rounded-md p-4 items-center flex gap-2 border shadow/5'
							>
								<img
									src='https://t4.ftcdn.net/jpg/04/31/64/75/360_F_431647519_usrbQ8Z983hTYe8zgA7t1XVc5fEtqcpa.jpg'
									alt='profile'
									className='size-10 rounded-full object-cover'
								/>
								<div>
									<h3 className='text-xl font-semibold text-blackSecondary'>Shavkat Mirziyoyev</h3>
									<p className='text-sm font-normal text-blackSecondary'>
										Jami 170 ta mahsulot yuklagan
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
				<div className='col-span-6 md:col-span-3 lg:col-span-2'>
					<div className='flex gap-2 font-bold text-xl items-center mb-5'>
						<CustomSelect title='Haftaning' values={['3d', 'Document', 'Letters']} />
						<p className=' md:text-lg xl:text-xl text-blackSecondary'>bestseller muallifar</p>
					</div>
					<div className='space-y-5'>
						{Array.from({ length: 5 }).map((_, index) => (
							<div
								key={index}
								className='bg-white rounded-md p-4 items-center flex gap-2 border shadow/5'
							>
								<img
									src='https://t4.ftcdn.net/jpg/04/31/64/75/360_F_431647519_usrbQ8Z983hTYe8zgA7t1XVc5fEtqcpa.jpg'
									alt='profile'
									className='size-10 rounded-full object-cover'
								/>
								<div>
									<h3 className='text-xl font-semibold text-blackSecondary'>Shavkat Mirziyoyev</h3>
									<p className='text-sm font-normal text-blackSecondary'>
										Jami 170 ta mahsulot yuklagan
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
				<div className='col-span-6 md:col-span-3 lg:col-span-2'>
					<div className='flex gap-2 font-bold text-xl items-center mb-5'>
						<CustomSelect title='Haftaning' values={['3d', 'Document', 'Letters']} />
						<p className='md:text-lg xl:text-xl text-blackSecondary'>top mahsulotlari</p>
					</div>
					<div className='space-y-5'>
						{Array.from({ length: 5 }).map((_, index) => (
							<div
								key={index}
								className='bg-white rounded-md p-4 items-center flex gap-2 border shadow/5'
							>
								<img
									src='https://t4.ftcdn.net/jpg/04/31/64/75/360_F_431647519_usrbQ8Z983hTYe8zgA7t1XVc5fEtqcpa.jpg'
									alt='profile'
									className='size-10 rounded-full object-cover'
								/>
								<div>
									<h3 className='text-xl font-semibold text-blackSecondary'>Shavkat Mirziyoyev</h3>
									<p className='text-sm font-normal text-blackSecondary'>
										Jami 170 ta mahsulot yuklagan
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
			<CustomCarousel
				cardClass='sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 2xl:basis-1/6'
				title='Ilmiy ishlar'
				data={data}
				Card={DocsCard}
			/>
			<CustomCarousel
				cardClass='md:basis-1/2 xl:basis-1/3 2xl:basis-1/4'
				title='3D modellar va interier dizaynlar'
				data={models}
				Card={ModelCard}
			/>
			<CustomCarousel
				cardClass=' md:basis-1/2 lg:basis-1/3  xl:basis-1/4 2xl:basis-1/4'
				title='Dizayn shablonlar'
				data={lessons}
				Card={LessTemplateCard}
			/>
			<CustomCarousel
				cardClass=' md:basis-1/2 lg:basis-1/3  xl:basis-1/4 2xl:basis-1/4'
				title='Video darsliklar'
				data={lessons}
				Card={LessTemplateCard}
			/>
			<h2 className=' text-4xl lg:text-[42px]  mb-5 font-medium '>Bizning IT servislarimiz</h2>
			<div className='grid gap-4 grid-cols-12'>
				{services.map(item => (
					<div
						key={item.title}
						className='rounded-lg shadow-xl/5 overflow-hidden col-span-12 lg:col-span-6 xl:col-span-4'
					>
						<img src={item.imgUrl} alt={item.title} className='w-full h-[220px] object-cover' />
						<Link
							to={'/'}
							className='bg-white p-4 h-[80px] relative flex items-center justify-between'
						>
							<item.icon className='absolute left-4 -top-4 size-8 bg-greenPrimary text-white rounded-md p-1' />
							<h2 className='text-xl font-semibold text-black'>{item.title}</h2>
							<ArrowRight className='text-greenPrimary text-2xl' />
						</Link>
					</div>
				))}
			</div>
		</div>
	)
}

export default Services
