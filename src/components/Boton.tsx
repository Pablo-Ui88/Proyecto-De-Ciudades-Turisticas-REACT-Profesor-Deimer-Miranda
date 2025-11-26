import React from 'react'
import Link from 'next/link'

export default function Boton() {
  return (
      <>
          <Link href="/Proyecto">
          <button className=" items-center justify-center px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all">
            Ir a proyecto
          </button>
         </Link>
      </>
  )
}
