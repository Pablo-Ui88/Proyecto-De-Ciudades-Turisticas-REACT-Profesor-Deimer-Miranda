import React from 'react'

export default function Header() {
  return (
      <>
    <header className="fixed top-0 left-0 w-full bg-white shadow-lg z-50">
      <nav className="flex items-center justify-between p-4 max-w-6xl mx-auto">
        <h1 className="text-xl font-bold">Proyecto Ciudades</h1>

        <img
          src="/Proyecto.png"
          alt="Logo"
          className="w-12 h-12 object-contain"
        />
      </nav>
    </header>
      
      
      </>
  )
}
