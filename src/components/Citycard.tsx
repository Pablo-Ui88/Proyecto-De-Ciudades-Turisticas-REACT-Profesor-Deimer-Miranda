'use client';
import React from 'react';

export default function CityCard({ nombre, poblacion, turismo, descripcion, imagen, color }) {
  return (
    <div
      className="relative w-full min-h-screen flex flex-col justify-center items-center text-white overflow-hidden transition-all duration-700 ease-in-out group"
      style={{ backgroundColor: color }}
    >
      {/* Imagen de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={imagen}
          alt={nombre}
          className="w-full h-full object-cover object-center transform scale-100 group-hover:scale-110 transition-transform duration-700"
        />
        {/* Overlay para mejorar legibilidad */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      </div>

      {/* Contenido centrado */}
      <div className="relative z-10 max-w-3xl text-center p-6 md:p-12 animate-fadeIn">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-wide drop-shadow-lg">
          {nombre}
        </h1>
        <p className="text-lg md:text-xl mb-2 opacity-90 drop-shadow-md">
          Población: {poblacion}
        </p>
        <p className="text-lg md:text-xl mb-2 opacity-90 drop-shadow-md">
          {turismo}
        </p>
        <p className="text-base md:text-lg opacity-80 mt-4 drop-shadow-md">
          {descripcion}
        </p>
      </div>

      {/* Animación flotante de un ícono o botón opcional */}
      <div className="absolute bottom-12 animate-bounce">
        <span className="text-white text-3xl md:text-5xl">⬇️</span>
      </div>
    </div>
  );
}
