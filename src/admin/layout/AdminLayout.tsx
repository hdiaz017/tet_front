import { useState } from 'react';
import { Outlet } from 'react-router';
import { AdminHeader } from '../custom/AdminHeader';
import { AdminSidebar } from '../custom/AdminSidebar';

export const AdminLayout = () => {
   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
   return (
      // h-screen asegura que el layout ocupe toda la pantalla y no más
      <div className='flex flex-col h-dvh bg-background text-foreground'>
         {/* 1. HEADER: Siempre arriba y a ancho completo */}
         <AdminHeader onMenuClick={() => setIsSidebarOpen(true)} />

         {/* 2. CONTENEDOR INFERIOR: Divide Sidebar y Contenido */}
         <div className='flex flex-1 overflow-hidden'>
            {/* --- SIDEBAR: Debajo del header --- */}
            <AdminSidebar
               isOpen={isSidebarOpen}
               onClose={() => setIsSidebarOpen(false)}
            />
            {/* --- MAIN CONTENT: Al lado del sidebar --- */}
            <main className='flex-1 overflow-y-auto '>
               <Outlet />
            </main>
         </div>
      </div>
   );
};
