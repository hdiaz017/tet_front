import { CustomLogo } from '@/components/custom/CustomLogo';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/store/auth.store';

import { Search } from 'lucide-react';
import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router';

export const CustomHeader = () => {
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
         <div className='container mx-auto px-4 lg:px-8'>
            <div className='flex flex-wrap h-auto py-2 gap-y-2 justify-between items-center md:flex-nowrap md:h-16 md:py-0'>
               {/* Logo */}
               <CustomLogo />

               {/* Nav */}
               {/* <nav className='flex items-center space-x-8'>
                  <Link to='/'>Productos</Link>
                  <Link to='/admin'>Dashboard</Link>
               </nav> */}
               {/* Search and Cart */}
               <div className='contents md:flex md:items-center md:space-x-4'>
                  <div className='order-last w-full md:order-none md:w-auto md:flex items-center space-x-2'>
                     <div className='relative w-full md:w-auto'>
                        <Search className='absolute  left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
                        <Input
                           ref={inputRef}
                           placeholder='Buscar productos...'
                           className='pl-9 w-full md:w-64 h-9 bg-white'
                           onKeyDown={handleSearch}
                           defaultValue={query}
                        />
                     </div>
                  </div>
                  <div className='flex items-center gap-2 md:contents'>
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
                  <Link to='/admin/'>
                     <Button
                        variant='default'
                        size='sm'
                        className='relative'
                        //   onClick={() => setIsCartOpen(true)}
                     >
                        DashBoard
                     </Button>
                  </Link>
                  </div>
               </div>
            </div>
         </div>
      </header>
   );
};
