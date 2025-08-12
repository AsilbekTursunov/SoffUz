import { Link } from 'react-router-dom'
import Lang from './Lang'
import Button from './Button'

const Navbar = () => {
  return (
    <div className='bg-white fixed top-0 w-full z-50'>
      <nav className=" custom-container min-h-20 font-poppins   place-content-center">
        <div className=' border-b h-10 font-normal lg:hidden flex  items-center justify-end gap-2' >
          <Link to={'/'} className='   text-center text-neutral-950 '>
            Sotuvchi bo’lish
          </Link>
          <Link to={'/'} className=' text-center text-neutral-950'>
            Qo’llanmalar
          </Link>
        </div>
        <div className="flex items-center font-normal justify-between py-2">
          <img src='/images/logo.svg' alt='logo' />
          <ul className="flex items-center gap-4">
            <Link to={'/'} className='nav-link'>
              Sotuvchi bo’lish
            </Link>
            <Link to={'/'} className='nav-link'>
              Qo’llanmalar
            </Link>
            <Lang />
            <Button btn='primary' className=' max-md:px-4 max-md:py-2 max-md:text-sm' >
              Kirish
            </Button>
          </ul>
        </div>
      </nav>

    </div>

  )
}

export default Navbar