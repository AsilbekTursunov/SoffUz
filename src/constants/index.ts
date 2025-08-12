import uz from '/public/images/uz.svg'
import ru from '/public/images/ru.svg'
import { BriefcaseBusiness, Brush, Code, FileText, Rocket, Share2 } from 'lucide-react'
export const languages = [
	{ label: 'UZB', name: 'uz', icon: uz },
	{
		label: 'RUS',
		name: 'ru',
		icon: ru,
	},
]

export const data = [
	{
		id: 1,
		imgUrl:
			'https://img2.hkrtcdn.com/36494/prd_3649381-MuscleBlaze-Carnage-Oversized-Tshirt-Charcoal-XLarge_o.jpg',
		title: 'MuscleBlaze Carnage Oversized T-shirt',
		desc: 'Yozgi futbolka',
		price: 85000,
	},
	{
		id: 2,
		imgUrl: 'https://m.media-amazon.com/images/I/61iBJGpSSVL._UY1000_.jpg',
		title: 'Qalin qishki kurtka',
		desc: 'Qishki kurtka',
		price: 450000,
	},
	{
		id: 3,
		imgUrl: 'https://kxadmin.metroshoes.com/product/158-216633-14-10/1200/158-216633M14.jpg',
		title: 'MetroSport Krossovka',
		desc: 'Sport krossovka',
		price: 320000,
	},
	{
		id: 4,
		imgUrl:
			'https://images.unsplash.com/photo-1473188588951-666fce8e7c68?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVhdGhlciUyMGJhZ3xlbnwwfHwwfHx8MA%3D%3D',
		title: 'Vintage Charm Sumka',
		desc: 'Charm sumka',
		price: 270000,
	},
	{
		id: 5,
		imgUrl:
			'https://watches.ae/cdn/shop/files/titoni-brand-collection-sep24-mob.jpg?v=1725947225&width=2400',
		title: 'Titoni Qo‘l soati',
		desc: 'Qo‘l soati',
		price: 150000,
	},
	{
		id: 6,
		imgUrl: 'https://m.media-amazon.com/images/I/61RahTQtAqL.jpg',
		title: 'Wireless Bluetooth Quloqchin',
		desc: 'Bluetooth quloqchin',
		price: 180000,
	},
	{
		id: 7,
		imgUrl: 'https://agilitegear.com/cdn/shop/files/Laptop_Carrier_BK-1.webp?v=1723463423',
		title: 'Agilite Laptop Sumkasi',
		desc: 'Laptop sumkasi',
		price: 120000,
	},
	{
		id: 8,
		imgUrl: 'https://m.media-amazon.com/images/I/91SFl4SfwTL._UF1000,1000_QL80_.jpg',
		title: 'Bestseller Kitob To‘plami',
		desc: 'Kitob to‘plami',
		price: 95000,
	},
	{
		id: 9,
		imgUrl: 'https://m.media-amazon.com/images/I/91SFl4SfwTL._UF1000,1000_QL80_.jpg',
		title: 'Premium Smartfon',
		desc: 'Smartfon',
		price: 2800000,
	},
	{
		id: 10,
		imgUrl:
			'https://olcha.uz/image/700x700/products/2022-06-26/kover-azata-0120b-krasnyy-1-61872-0.jpeg',
		title: 'Azata Uy Gilami',
		desc: 'Uy gilami',
		price: 650000,
	},
]

export const models = [
	{
		id: 1,
		imgUrl:
			'https://p.turbosquid.com/ts-thumb/oQ/kHwJnu/DwsTHxqt/airbus_a320_neo_sky_close_02/jpg/1607895492/1920x1080/fit_q87/5b49e64ce870bc20a8159e700c2d1ab8de27967e/airbus_a320_neo_sky_close_02.jpg',
		title: 'Airplane 3d model',
		desc: 'Yozgi futbolka',
		fileFormats: ['obj', 'max', 'fbx'],
		price: 850000,
	},
	{
		id: 2,
		imgUrl:
			'https://p.turbosquid.com/ts-thumb/QU/MYikke/NJ/pilot_ren_coronacamera001c/jpg/1685369403/1920x1080/fit_q87/66e662071904ea86576d075ed9cad3e0d6fd26dc/pilot_ren_coronacamera001c.jpg',
		title: 'Pilot 3d model with details',
		desc: 'Qishki kurtka',
		fileFormats: ['obj', 'max', 'blend'],
		price: 450000,
	},
	{
		id: 3,
		imgUrl:
			'https://p.turbosquid.com/ts-thumb/KP/A2gcrD/G9/image_1/jpg/1664264811/1920x1080/fit_q87/2218ce3281c445843ff7336364d51c9eaadf18a5/image_1.jpg',
		title: 'Workman Safety PPE HD',
		desc: 'Sport krossovka',
		fileFormats: ['obj', 'max', 'blend'],
		price: 320000,
	},
	{
		id: 4,
		imgUrl:
			'https://p.turbosquid.com/ts-thumb/36/tJP9kq/CW/0/png/1647097068/1920x1080/fit_q87/403be9bb0a56fc99f66e5411e60810666625e3ad/0.jpg',
		title: 'Full Photography Equipment Collection',
		desc: 'Charm sumka',
		fileFormats: ['obj', 'max', 'fbx'],
		price: 270000,
	},
	{
		id: 5,
		imgUrl:
			'https://p.turbosquid.com/ts-thumb/DV/ryuinp/Ss/typewriterremington101923oldvray3dmodel001/jpg/1724888600/1920x1080/fit_q87/72effa0dbca2cf768cd7b21aa80ddaf48b26534e/typewriterremington101923oldvray3dmodel001.jpg',
		title: 'Typewriter Remington 10 1923 Old',
		desc: 'Qo‘l soati',
		fileFormats: ['obj', 'max', 'blend'],
		price: 150000,
	},
	{
		id: 6,
		imgUrl:
			'https://p.turbosquid.com/ts-thumb/IN/nAlXqg/BqAyi4c2/plantset070600/jpg/1528458022/1920x1080/fit_q87/beb5fbbf5b776e203d99fe5e66afe4d96f0fcc24/plantset070600.jpg',
		title: 'Collection of ornamental plants in pots',
		desc: 'Bluetooth quloqchin',
		fileFormats: ['obj', 'max', 'blend', 'fbx'],
		price: 180000,
	},
]

export const lessons = [
	{
		id: 1,
		title: 'Grafik dizayn, logo, product and smm dizayn shablonlari',
		price: 9234244,
		imgUrl: '/images/dars-1.png',
	},
	{
		id: 1,
		title: 'Grafik dizayn, logo, product and smm dizayn shablonlari',
		price: 1241241,
		imgUrl: '/images/dars-2.png',
	},
	{
		id: 1,
		title: 'Grafik dizayn, logo, product and smm dizayn shablonlari',
		price: 8079732,
		imgUrl: '/images/dars-3.png',
	},
	{
		id: 1,
		title: 'Grafik dizayn, logo, product and smm dizayn shablonlari',
		price: 452323,
		imgUrl: '/images/dars-4.png',
	},
	{
		id: 1,
		title: 'Grafik dizayn, logo, product and smm dizayn shablonlari',
		price: 12412,
		imgUrl: '/images/dars-5.png',
	},
	{
		id: 1,
		title: 'Grafik dizayn, logo, product and smm dizayn shablonlari',
		price: 5463523,
		imgUrl: '/images/dars-6.png',
	},
	{
		id: 1,
		title: 'Grafik dizayn, logo, product and smm dizayn shablonlari',
		price: 654352,
		imgUrl: '/images/dars-7.png',
	},
	{
		id: 1,
		title: 'Grafik dizayn, logo, product and smm dizayn shablonlari',
		price: 1414523,
		imgUrl: '/images/dars-8.png',
	},
]

export const services = [
	{
		icon: Code,
		title: 'Rivojlanish & IT',
		imgUrl: '/images/it.png',
	},
	{
		icon: Brush,
		title: 'Dizayn',
		imgUrl: '/images/dizayn.png',
	},
	{
		icon: BriefcaseBusiness,
		title: 'Biznes & Hayot',
		imgUrl: '/images/business.png',
	},
	{
		icon: Share2,
		title: 'Social Media & Reklama',
		imgUrl: '/images/social.png',
	},
	{
		icon: Rocket,
		title: 'SEO & Traffics',
		imgUrl: '/images/seo.png',
	},
	{
		icon: FileText,
		title: 'Matnlar & Tarjimalar',
		imgUrl: '/images/translate.png',
	},
]
