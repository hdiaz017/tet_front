import { Link } from 'react-router';
import { Plus, SaveAll, Tag, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdminTitle } from '@/admin/custom/AdminTitle';
import { Button } from '@/components/ui/button';
import type { Product } from '@/types/product.interface';
import { useForm } from 'react-hook-form';

interface Props {
   product: Product;
   title: string;
   subtitle: string;
   onSubmit: (productLike: Partial<Product>) => Promise<void>;
}

export const ProductForm = ({ product, title, subtitle, onSubmit }: Props) => {
   const {
      register,
      handleSubmit,
      formState: { errors },
   } = useForm({
      defaultValues: product,
   });

   return (
      <form onSubmit={handleSubmit(onSubmit)}>
         <div className='flex flex-wrap justify-between items-center gap-4 p-4 sm:p-6 space-y-6 '>
            <AdminTitle title={title} subtitle={subtitle} />
            <div className='flex flex-wrap justify-end mb-0 sm:mb-10 gap-4'>
               <Button variant='outline'>
                  <Link
                     to='/admin/products'
                     className='flex items-center gap-2'
                  >
                     <X className='w-4 h-4' />
                     Cancelar
                  </Link>
               </Button>

               <Button type='submit'>
                  <SaveAll className='w-4 h-4' />
                  Guardar cambios
               </Button>
            </div>
         </div>

         <div className='max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-8 '>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 '>
               {/* Main Form */}
               <div className='lg:col-span-2 space-y-6'>
                  {/* Basic Information */}
                  <div className='bg-white rounded-xl shadow-lg border border-slate-200 p-4 sm:p-6'>
                     <h2 className='text-xl font-semibold text-slate-800 mb-6'>
                        Información del producto
                     </h2>

                     <div className='space-y-6'>
                        <div>
                           <label className='block text-sm font-medium text-slate-700 mb-2'>
                              Título del producto
                           </label>
                           <input
                              type='text'
                              {...register('name', { required: true })}
                              className={cn(
                                 'w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200',
                                 {
                                    'border-red-500': errors.name,
                                 },
                              )}
                              placeholder='Título del producto'
                           />
                           {errors.name && (
                              <p className='text-red-500 text-sm'>
                                 El título del producto es requerido.{' '}
                              </p>
                           )}
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                           <div>
                              <label className='block text-sm font-medium text-slate-700 mb-2'>
                                 Precio ($)
                              </label>
                              <input
                                 type='number'
                                 {...register('price', {
                                    required: true,
                                    min: 1,
                                 })}
                                 className='w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200'
                                 placeholder='Precio del producto'
                              />
                              {errors.price && (
                                 <p className='text-red-500 text-sm'>
                                    El precio del producto debe ser mínimo
                                    1.{' '}
                                 </p>
                              )}
                           </div>

                           <div>
                              <label className='block text-sm font-medium text-slate-700 mb-2'>
                                 Stock del producto
                              </label>
                              <input
                                 type='number'
                                 {...register('stockQuantity', {
                                    required: true,
                                    min: 1,
                                 })}
                                 className='w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200'
                                 placeholder='Stock del producto'
                              />
                              {errors.stockQuantity && (
                                 <p className='text-red-500 text-sm'>
                                    El stock del producto debe ser mínimo
                                    1.{' '}
                                 </p>
                              )}
                           </div>
                        </div>

                        <div>
                           <label className='block text-sm font-medium text-slate-700 mb-2'>
                              Descripción del producto
                           </label>
                           <textarea
                              {...register('description', { required: true })}
                              rows={5}
                              className='w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none'
                              placeholder='Descripción del producto'
                           />
                           {errors.description && (
                              <p className='text-red-500 text-sm'>
                                 La descripción del producto es requerido.{' '}
                              </p>
                           )}
                        </div>
                     </div>
                  </div>

                  {/* Category */}
                  <div className='bg-white rounded-xl shadow-lg border border-slate-200 p-4 sm:p-6'>
                     <h2 className='text-xl font-semibold text-slate-800 mb-6'>
                        Categorías
                     </h2>

                     <div className='space-y-4'>
                        <div className='flex flex-wrap gap-2'>
                           <span className='inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 border border-green-200'>
                              <Tag className='h-3 w-3 mr-1' />
                              {product.category}
                              <button className='ml-2 text-green-600 hover:text-green-800 transition-colors duration-200'>
                                 <X className='h-3 w-3' />
                              </button>
                           </span>
                        </div>

                        <div className='flex gap-2'>
                           <input
                              type='text'
                              {...register('category', { required: true })}
                              // onKeyDown={(e) => e.key === 'Enter' && addTag()}
                              placeholder='Añadir nueva categoría...'
                              className='flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200'
                           />
                           <Button className='px-4 py-2rounded-lg '>
                              <Plus className='h-4 w-4' />
                           </Button>
                           {errors.category && (
                              <p className='text-red-500 text-sm'>
                                 El título del producto es requerido.{' '}
                              </p>
                           )}
                        </div>
                     </div>
                  </div>
               </div>

               {/* Sidebar */}
               <div className='space-y-6'>
                  {/* Product Images */}
                  <div className='bg-white rounded-xl shadow-lg border border-slate-200 p-4 sm:p-6'>
                     <h2 className='text-xl font-semibold text-slate-800 mb-6'>
                        Imágenes del producto
                     </h2>

                     {/* Drag & Drop Zone */}
                     {/* <div
                        className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200 ${
                           dragActive
                              ? 'border-blue-400 bg-blue-50'
                              : 'border-slate-300 hover:border-slate-400'
                        }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                     >
                        <input
                           type='file'
                           multiple
                           accept='image/*'
                           className='absolute inset-0 w-full h-full opacity-0 cursor-pointer'
                           onChange={handleFileChange}
                        />
                        <div className='space-y-4'>
                           <Upload className='mx-auto h-12 w-12 text-slate-400' />
                           <div>
                              <p className='text-lg font-medium text-slate-700'>
                                 Arrastra las imágenes aquí
                              </p>
                              <p className='text-sm text-slate-500'>
                                 o haz clic para buscar
                              </p>
                           </div>
                           <p className='text-xs text-slate-400'>
                              PNG, JPG, WebP hasta 10MB cada una
                           </p>
                        </div>
                     </div> */}
                     <div>
                        <input
                           type='text'
                           {...register('image')}
                           placeholder='Añadir imagen...'
                           className='flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200'
                        />
                     </div>

                     {/* Current Images */}
                     <div className='mt-6 space-y-3'>
                        <h3 className='text-sm font-medium text-slate-700'>
                           Imágenes actuales
                        </h3>
                        <div className='grid grid-cols-2 gap-3'>
                           <div className='relative group'>
                              <div className='aspect-square bg-slate-100 rounded-lg border border-slate-200 flex items-center justify-center'>
                                 <img
                                    src={
                                       product.image ||
                                       'https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original'
                                    }
                                    alt='Product'
                                    className='w-full h-full object-cover rounded-lg'
                                 />
                              </div>
                              <button className='absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200'>
                                 <X className='h-3 w-3' />
                              </button>
                              <p className='mt-1 text-xs text-slate-600 truncate'>
                                 {product.image}
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Product Status */}
                  <div className='space-y-6'>
                     <div className='bg-white rounded-xl shadow-lg border border-slate-200 p-4 sm:p-6'>
                        <h2 className='text-xl font-semibold text-slate-800 mb-6'>
                           Estado del producto
                        </h2>

                        <div className='space-y-4'>
                           <div className='flex items-center justify-between p-3 bg-slate-50 rounded-lg'>
                              <span className='text-sm font-medium text-slate-700'>
                                 Estado
                              </span>
                              <span className='px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full'>
                                 Activo
                              </span>
                           </div>

                           <div className='flex items-center justify-between p-3 bg-slate-50 rounded-lg'>
                              <span className='text-sm font-medium text-slate-700'>
                                 Inventario
                              </span>
                              <span
                                 className={`px-2 py-1 text-xs font-medium rounded-full ${
                                    product.stockQuantity > 10
                                       ? 'bg-green-100 text-green-800'
                                       : product.stockQuantity > 0
                                         ? 'bg-yellow-100 text-yellow-800'
                                         : 'bg-red-100 text-red-800'
                                 }`}
                              >
                                 {product.stockQuantity > 10
                                    ? 'En stock'
                                    : product.stockQuantity > 0
                                      ? 'Bajo stock'
                                      : 'Sin stock'}
                              </span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </form>
   );
};
