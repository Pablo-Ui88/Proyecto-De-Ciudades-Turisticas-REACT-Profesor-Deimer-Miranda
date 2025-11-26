'use client';
import React from 'react';
import { useParams } from 'next/navigation';

export default function Page() {
  const params = useParams();
  const ciudad = params.ciudad as string;
  const des = params.des as string;

  return (
    <div className="w-48 sm:w-56 lg:w-64 p-4 border-2 border-black rounded-3xl flex flex-col items-center justify-center bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <img
        className="w-24 h-24 sm:w-32 sm:h-32 object-contain mb-4 rounded-full"
        src="/777.webp"
        alt="Producto"
      />
      <h1 className="text-center font-extrabold text-red-600 text-lg sm:text-xl mb-2">
        Id del producto = {ciudad}
      </h1>
      <p className="text-center font-mono text-blue-700 text-sm sm:text-base">
        Producto = {des}
      </p>
      <button className="mt-3 px-4 py-2 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors duration-300">
        Ver detalles
      </button>
    </div>
  );
}

