import CityCard from '@/components/Citycard'
import React from 'react'
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function page() {
  return (
    <>
         <CityCard
           nombre="Paris"
           poblacion="\(2.1\) millones en la ciudad y \(11.1\) millones en su área metropolitana"
           turismo=" la Torre Eiffel y el Museo del Louvre. "
           descripcion="Capital de la moda"
           imagen="/paris.jpg"
           color="purple"
      />
<div className="flex justify-center mt-8">
  <Link href="/Proyecto/ciudades">
    <Button className="flex items-center justify-center px-6 py-3">
      Volver a la lista de páginas
    </Button>
  </Link>
</div>
    </>  
  )
}
