import ReactPlayer from 'react-player'
import AnimatedNumber from 'animated-number-react2'
const AboutUs = () => {
	return (
		<>
			<div className='custom-container font-poppins pt-20'>
				<h2 className=' text-4xl lg:text-[42px] font-medium   my-10'>
					Soff.uz - bu qanday loyiha?
				</h2>
				<div className='h-72 md:h-96 xl:h-[580px]'>
					<ReactPlayer
						src='https://www.youtube.com/watch?v=KQq9wKKJkFs'
						style={{ height: '100%' }}
						width={'100%'}
						controls
					/>
				</div>

				<h2 className=' text-4xl text-center lg:text-[42px] font-medium  mt-20'>
					Shu kunga qadar!
				</h2>
			</div>
			<div className='bg-greenPrimary py-10 mt-10 font-inter'>
				<div className='custom-container'>
					<div className='grid grid-cols-4 items-center gap-5'>
						<div className='col-span-4 md:col-span-2 xl:col-span-1 place-content-center text-white text-xl'>
							<div className='flex flex-col items-center justify-center'>
								<span className='text-4xl font-medium'>
									<AnimatedNumber value={5} duration={5000} />+
								</span>
								<p className='text-xl font-light'>Yillik Tajriba</p>
							</div>
						</div>
						<div className='col-span-4 md:col-span-2 xl:col-span-1 place-content-center text-white text-xl'>
							<div className='flex flex-col items-center justify-center'>
								<span className='text-4xl font-medium'>
									<AnimatedNumber value={110} duration={5000} />+
								</span>
								<p className='text-xl font-light'>Tugatilgan ishlar</p>
							</div>
						</div>
						<div className='col-span-4 md:col-span-2 xl:col-span-1 place-content-center text-white text-xl'>
							<div className='flex flex-col items-center justify-center'>
								<span className='text-4xl font-medium'>
									<AnimatedNumber value={17} duration={5000} />+
								</span>
								<p className='text-xl font-light'>Mavjud Loyihalar</p>
							</div>
						</div>
						<div className='col-span-4 md:col-span-2 xl:col-span-1 place-content-center text-white text-xl'>
							<div className='flex flex-col items-center justify-center'>
								<span className='text-4xl font-medium'>
									<AnimatedNumber value={243} duration={5000} />+
								</span>
								<p className='text-xl font-light'>Mutaxassislar soni</p>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className='custom-container  mt-20 pb-20'>
				<h2 className=' text-4xl lg:text-[42px]  my-5 font-medium '>
					Soff — faqatgina intellektual mulk bozori emas
				</h2>
				<div className='grid grid-cols-6 gap-5 font-inter'>
					<div className=' col-span-6 md:col-span-3 xl:col-span-2 w-full h-[240px] rounded-xl bg-white shadow/5 border flex flex-col justify-between p-8'>
						<img src='/images/logo.svg' alt='logo' className='w-48' />
						<p className='tex-xl font-normal text-black'>SOFF.UZ - Intellektual mulk marketi</p>
					</div>
					<div className=' col-span-6 md:col-span-3 xl:col-span-2 w-full h-[240px] rounded-xl bg-greenPrimary text-white shadow/5 border flex flex-col justify-between p-8'>
						<h1 className='text-4xl'>Soff Jamoasi</h1>
						<p className='tex-xl font-normal '>SOFF.UZ - Intellektual mulk marketi</p>
					</div>
					<div className=' col-span-6 md:col-span-3 xl:col-span-2 w-full h-[240px] rounded-xl bg-white shadow/5 border flex flex-col justify-between p-8'>
						<img src='/images/soffstudy.svg' alt='logo' className='w-48' />
						<p className='tex-xl font-normal text-black'>
							SOFF STUDY - Zamonaviy kasblarni o’qitish markazi
						</p>
					</div>
					<div className=' col-span-6 md:col-span-3 xl:col-span-2 w-full h-[240px] rounded-xl bg-white shadow/5 border flex flex-col justify-between p-8'>
						<img src='/images/soff.svg' alt='logo' className='w-48' />
						<p className='tex-xl font-normal text-black'>
							SOFFHUB - Biznes uchun raqamli yechimlar
						</p>
					</div>
					<div className=' col-span-6 md:col-span-3 xl:col-span-2 w-full h-[240px] rounded-xl bg-white shadow/5 border flex flex-col justify-between p-8'>
						<img src='/images/soffbirja.svg' alt='logo' className='w-48' />
						<p className='tex-xl font-normal text-black'>SOFF BIRJA - Intellektual mulk birjasi</p>
					</div>
					<div className=' col-span-6 md:col-span-3 xl:col-span-2 w-full h-[240px] rounded-xl bg-white shadow/5 border flex flex-col justify-between p-8'>
						<img src='/images/soffcrm.svg' alt='logo' className='w-48' />
						<p className='tex-xl font-normal text-black'>
							SOFFCRM - O’quv markazlar uchun crm tizim
						</p>
					</div>
				</div>
			</div>
		</>
	)
}

export default AboutUs
