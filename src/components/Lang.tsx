import { useState } from 'react'
import { languages } from '@/constants'
import type { ILang } from '@/types'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

const Lang = () => {
  const [lang, setLang] = useState<ILang>(languages[0])
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger >
            <div className="flex items-center gap-3">
              <img src={lang?.icon} alt='flag' className='rounded-full size-5 border object-cover' />
              <p className="font-normal text-sm">{lang?.label}</p>
            </div>
          </NavigationMenuTrigger>
          <NavigationMenuContent className=''>
            <ul className="w-20 gap-4">
              <li>
                {languages.map(item =>
                  <NavigationMenuLink className='h-10' asChild onClick={() => setLang(item)}>
                    <div className="flex items-center flex-row gap-3">
                      <p className="font-normal text-base">{item?.label}</p>
                      <img src={item?.icon} alt='flag' className='rounded-full size-6 border object-cover' />
                    </div>
                  </NavigationMenuLink>
                )}
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export default Lang