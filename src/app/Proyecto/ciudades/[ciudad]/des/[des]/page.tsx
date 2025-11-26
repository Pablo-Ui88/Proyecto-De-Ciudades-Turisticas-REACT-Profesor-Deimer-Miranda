'use client';
import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Page() {
  const params = useParams();
  const ciudad = params.ciudad as string;
  const des = params.des as string;

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center bg-gradient-to-br from-purple-200 via-pink-100 to-yellow-100 p-6 overflow-hidden relative">
      

      <div className="absolute -top-20 -left-20 w-60 h-60 bg-purple-400 rounded-full opacity-30 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-400 rounded-full opacity-30 blur-3xl animate-pulse"></div>

   
      <div className="relative max-w-5xl w-full flex flex-col lg:flex-row items-center justify-center bg-gradient-to-tr from-white/80 via-white/60 to-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-6 lg:p-12 transition-all duration-700 hover:shadow-4xl">
        

        <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mb-6 lg:mb-0 lg:mr-8 group overflow-hidden rounded-2xl shadow-2xl">
          <img
            className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
            src="/a.jpg"
            alt="Producto"
          />
    
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
        </div>

 
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-red-600 mb-4 tracking-wide drop-shadow-lg animate-fadeIn">
            Ciudad : {ciudad}
          </h1>
          <p className='text-base sm:text-lg text-blue-700 mb-6 max-w-md opacity-90 leading-relaxed animate-fadeIn delay-150'>{des}</p>
          <p className="text-base sm:text-lg text-blue-700 mb-6 max-w-md opacity-90 leading-relaxed animate-fadeIn delay-150">
            Descripción = Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo consectetur
            libero repellat incidunt voluptas dolorem enim, ullam magni omnis asperiores ipsam
            aliquid obcaecati distinctio assumenda nam corrupti? Sit, dicta iusto.
          </p>
          <button className="px-6 py-3 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white font-semibold rounded-full hover:scale-105 hover:shadow-xl transition-all duration-500">
            Ver detalles
          </button>
        </div>

      </div>

      <div className="absolute bottom-10 animate-bounce text-3xl text-white/80">
        ⬇️
      </div>

      <div className="flex justify-center mt-8">
      <Link href="/Proyecto/ciudades">
      <Button className="flex items-center justify-center px-6 py-3">
      Volver a la lista de páginas
      </Button>
      </Link>
      </div>

    </div>
  );
}