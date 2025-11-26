import CityCard from '@/components/Citycard'
import React from 'react'
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function page() {
  return (
<>

     <CityCard 
            nombre="Kuala Lumpur"
            poblacion=" \(1.7\) millones en la ciudad"
            turismo="las Torres Petronas y las Cuevas de Batu"
            descripcion="Ciudad tropical de malasia"
            imagen="/kualalumpur.jpg"
            color="orange"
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
