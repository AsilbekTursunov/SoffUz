import Button from '../Button'
import { cn } from '@/lib/utils'

interface IServiceCard {
  url: string
  title: string
  className: string
}

const ServiceCard = ({ url, title, className }: IServiceCard) => {
  return (
    <div className={cn(` flex font-poppins flex-col h-[268px] justify-between rounded-lg  relative overflow-hidden object-contain `, className)}>
      <img src={url} alt={title} className='h-full brightness-50 object-cover' />
      <div className="absolute top-0 lef-0 w-full  flex flex-col h-full justify-between px-5 py-7">
        <h3 className="text-white text-xl lg:text-3xl font-bold">{title}</h3>
        <div>
          <Button className='px-2 py-1 font-semibold' btn='primary'>Ko'rib chiqish</Button>
        </div>
      </div>
    </div>
  )
}

export default ServiceCard