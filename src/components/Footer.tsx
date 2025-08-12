import { Instagram, Linkedin, Mail, Phone, Send, Youtube } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
	return (
		<div className='bg-white '>
			<div className='custom-container py-10 font-inter'>
				<div className='grid grid-cols-12 gap-5'>
					<div className='col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-4 xl:col-span-3 '>
						<img src='/images/logo.svg' alt='logo-footer' className='w-48' />
						<h3 className='font-bold text-xl tex-black mt-5'>Raqamli xizmatlar bozori</h3>
					</div>
					<div className='col-span-12  sm:col-span-6 md:col-span-3 lg:col-span-2 xl:col-span-2 '>
						<p className='text-xl font-inter font-semibold  text-black mb-5'>Kompaniya</p>
						<ul className='space-y-3 text-start text-sm text-blackSecondary'>
							<Link className='block hover:translate-x-3 transition-all' to='/'>
								Biz haqimizda
							</Link>
							<Link className='block hover:translate-x-3 transition-all' to='/'>
								Soff Study
							</Link>
							<Link className='block hover:translate-x-3 transition-all' to='/'>
								Soff CRM
							</Link>
							<Link className='block hover:translate-x-3 transition-all' to='/'>
								Soff HUB
							</Link>
							<Link className='block hover:translate-x-3 transition-all' to='/'>
								Soff Birja
							</Link>
						</ul>
					</div>
					<div className='col-span-12 sm:col-span-6 md:col-span-3 lg:col-span-3 xl:col-span-2 '>
						<p className='text-xl font-semibold text-black mb-5'>Xizmatlar katalogi</p>
						<ul className='space-y-3 text-start text-sm text-blackSecondary'>
							<Link className='block hover:translate-x-3 transition-all' to='/'>
								Ilmiy ishlar
							</Link>
							<Link className='block hover:translate-x-3 transition-all' to='/'>
								3D modellar
							</Link>
							<Link className='block hover:translate-x-3 transition-all' to='/'>
								Dizayn shablonlari
							</Link>
							<Link className='block hover:translate-x-3 transition-all' to='/'>
								Veb saytlar
							</Link>
							<Link className='block hover:translate-x-3 transition-all' to='/'>
								Video darsliklar
							</Link>
						</ul>
					</div>
					<div className='col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-3 xl:col-span-3 '>
						<p className='text-xl font-semibold text-black mb-5'>Ijtimoiy tarmoqlarimiz</p>
						<ul className='space-y-3 text-start text-sm text-blackSecondary'>
							<Link
								className=' hover:translate-x-3 transition-all items-center flex gap-2'
								to='https://www.youtube.com/@soffuz'
								target='_blank'
							>
								<Youtube className='text-greenPrimary size-5' />
								@soffuz
							</Link>
							<Link className='items-center gap-2 flex hover:translate-x-3 transition-all' to='/'>
								<Send className='text-greenPrimary size-5' />
								t.me/soff_uz
							</Link>
							<Link className='items-center gap-2 flex hover:translate-x-3 transition-all' to='/'>
								<Instagram className='text-greenPrimary size-5' />
								soffuz_
							</Link>
							<Link className='items-center gap-2 flex hover:translate-x-3 transition-all' to='/'>
								<Linkedin className='text-greenPrimary size-5' />
								Soff HUB
							</Link>
						</ul>
					</div>
					<div className='col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-6 xl:col-span-2 '>
						<p className='text-xl font-semibold text-black mb-5'>Biz bilan bog'lanish</p>
						<ul className='space-y-3 text-start text-sm text-blackSecondary'>
							<Link
								className=' hover:translate-x-3 transition-all items-center flex gap-2'
								to='https://www.youtube.com/@soffuz'
								target='_blank'
							>
								<Phone className='text-greenPrimary size-5' />
								+998 (91) 008 67 89
							</Link>
							<Link className='items-center gap-2 flex hover:translate-x-3 transition-all' to='/'>
								<Send className='text-greenPrimary size-5' />
								@soffuz_support
							</Link>
							<Link className='items-center gap-2 flex hover:translate-x-3 transition-all' to='/'>
								<Mail className='text-greenPrimary size-5' />
								soffuz@gmail.com
							</Link>
						</ul>
					</div>
				</div>
				<div className='grid grid-cols-12 gap-2'></div>
			</div>
		</div>
	)
}

export default Footer
