import CityCard from '@/components/Citycard'
import React from 'react'
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function page() {
  return (
    <>
     <CityCard
            nombre="Los Angeles"
            poblacion="aproximadamente \(18.7\) millones en su área metropolitana"
            turismo="el Paseo de la Fama y el Observatorio Griffith"
            descripcion="Ciudad tropical de USA."
            imagen="/losangeles.webp"
            color="black"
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
