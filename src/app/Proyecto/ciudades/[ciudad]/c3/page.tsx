import CityCard from '@/components/Citycard'
import React from 'react'
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function page() {
  return (
    <>
    <CityCard
            nombre="Tel Aviv"
            poblacion="460 mil"
            turismo=" Playa Gordon y el Puerto de Jaffa"
            descripcion="Ciudad moderna y tecnológica en Israel."
            imagen="/telaviv.jpg"
            color="#7C3AED"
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
