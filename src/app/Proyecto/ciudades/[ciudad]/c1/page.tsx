'use client';
import CityCard from '@/components/Citycard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';


export default function c1() {
  return (
    <>
          <CityCard
            nombre="Medellín"
            poblacion="2.6 millones"
            turismo="la Plaza Botero y el Parque Arví"
            descripcion="Ciudad innovadora en Colombia con clima primaveral."
            imagen="/medellin.jpg"
            color="#1E3A8A"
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
