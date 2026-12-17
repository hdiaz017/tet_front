import { CustomLogo } from '@/components/custom/CustomLogo';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/store/auth.store';

import { Menu, Search } from 'lucide-react';
import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router';

interface Props {
   onMenuClick: () => void;
}

export const AdminHeader = ({ onMenuClick }: Props) => {
   const inputRef = useRef<HTMLInputElement>(null);
   const { logout } = useAuthStore();

   const [searchParams, setSearchParams] = useSearchParams();

   const query = searchParams.get('query') || '';
   const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.code !== 'Enter') return;
      const newSearchParams = new URLSearchParams();
      const query = inputRef.current?.value || '';
      if (!query) {
         newSearchParams.delete('query');
      } else {
         newSearchParams.set('query', query);
      }
      setSearchParams(newSearchParams);
   };

   return (
      <header className='sticky top-0 z-50 w-full bg-slate-50 border-b backdrop-blur-lg'>
         <div className='container mx-auto px-3 sm:px-4 lg:px-8'>
            <div className='flex h-16 justify-between items-center'>
               <div className='flex items-center gap-2 min-w-0'>
                  {/* Hamburguesa (solo móvil) */}
                  <Button
                     variant='ghost'
                     size='icon'
                     className='md:hidden shrink-0'
                     aria-label='Abrir menú'
                     onClick={onMenuClick}
                  >
                     <Menu className='h-5 w-5' />
                  </Button>
                  {/* Logo */}
                  <CustomLogo />
               </div>

               {/* Nav */}
               {/* <nav className='flex items-center space-x-8'>
                  <Link to='/'>Productos</Link>
                  <Link to='/admin'>Dashboard</Link>
               </nav> */}
               {/* Search and Cart */}
               <div className='flex items-center space-x-2 md:space-x-4'>
                  <div className='hidden md:flex items-center space-x-2'>
                     <div className='relative'>
                        <Search className='absolute  left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                        <Input
                           ref={inputRef}
                           placeholder='Buscar productos...'
                           className='pl-9 w-64 h-9 bg-white'
                           onKeyDown={handleSearch}
                           defaultValue={query}
                        />
                     </div>
                  </div>
                  {
                     <Button
                        variant='default'
                        size='sm'
                        className='md:ml-2'
                        onClick={logout}
                     >
                        Logout
                     </Button>
                  }
                  <Link to='/'>
                     <Button
                        variant='default'
                        size='sm'
                        className='relative'
                        //   onClick={() => setIsCartOpen(true)}
                     >
                        Tienda
                     </Button>
                  </Link>
               </div>
            </div>
         </div>
      </header>
   );
};
