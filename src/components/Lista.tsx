'use client';
import React from 'react';
import Link from 'next/link';

export default function Lista() {
  const ciudades = [
    { nombre: "Medellín", id: "c1" },
    { nombre: "Rio de Janeiro", id: "c2" },
    { nombre: "Tel Aviv", id: "c3" },
    { nombre: "Kuala Lumpur", id: "c4" },
    { nombre: "Los Ángeles", id: "c5" },
    { nombre: "París", id: "c6" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-tr from-purple-200 via-pink-100 to-yellow-100 p-8">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-pink-600 to-red-500 drop-shadow-lg animate-fadeIn">
        Explora las Ciudades
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-5xl">
        {ciudades.map((ciudad, index) => (
          <Link
            key={index}
            href={`/Proyecto/ciudades/${ciudad.nombre}/${ciudad.id}`}
            className="relative group rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 transform hover:scale-105 hover:shadow-4xl"
          >
            {/* Fondo con gradiente dinámico */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Contenido */}
            <div className="relative p-6 flex flex-col items-center justify-center text-center z-10 text-white">
              <span className="text-2xl md:text-3xl font-bold mb-2 tracking-wider drop-shadow-lg group-hover:scale-110 transition-transform duration-500">
                {ciudad.nombre}
              </span>
              <span className="text-sm md:text-base opacity-80 drop-shadow-md group-hover:opacity-100 transition-opacity duration-500">
                Descubre lo exótico y sorprendente
              </span>
            </div>

            {/* Efecto decorativo animado */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/20 blur-3xl animate-pulse group-hover:blur-2xl"></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
