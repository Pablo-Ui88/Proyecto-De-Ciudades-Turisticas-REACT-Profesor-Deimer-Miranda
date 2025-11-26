import CityCard from '@/components/Citycard'
import React from 'react'
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function page() {
  return (
    <>
    <CityCard
            nombre="Río de Janeiro"
            poblacion="6.7 millones"
            turismo=", la Estatua de Cristo Redentor y la Playa de Copacabana"
            descripcion="Famosa por sus playas, Cristo Redentor y carnaval."
            imagen="/riodejaneiro.webp"
            color="#047857"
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
