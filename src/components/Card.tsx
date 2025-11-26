import React from 'react'

export default function Card() {
  return (
    <>
    <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center gap-4 hover:shadow-xl transition-shadow duration-300">

  <img 
    className="w-32 h-32 rounded-full object-cover ring-4 ring-blue-500 shadow-md" 
    src="/2.jpeg" 
    alt="Foto" 
  />

  <h1 className="text-xl font-bold text-gray-800">
    Juan Pablo Zuleta Valencia
  </h1>

  <p className="text-gray-600 text-center">
    Estudiante Técnico en Programación de Software
  </p>

</div>
    
    </>
  )
}
