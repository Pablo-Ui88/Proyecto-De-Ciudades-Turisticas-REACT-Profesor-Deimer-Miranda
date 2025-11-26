'use client';
import Lista from "@/components/Lista";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button"
import Link from "next/link";
import Header from "@/components/Header";

const ciudades = [
  { src: "/telaviv.jpg", name: "Tel Aviv" },
  { src: "/kualalumpur.jpg", name: "Kuala Lumpur" },
  { src: "/losangeles.webp", name: "Los Angeles" },
  { src: "/paris.jpg", name: "Paris" },
  { src: "/medellin.jpg", name: "Medellín" },
  { src: "/riodejaneiro.webp", name: "Río de Janeiro" },
];

export default function ProyectoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 pt-32 px-4">
      <Header/>


      <div className="max-w-5xl mx-auto mb-12 relative">
        <Carousel className="rounded-3xl shadow-2xl bg-white/20 backdrop-blur p-4">
          <CarouselContent className="p-4 gap-6">
            {ciudades.map((ciudad, i) => (
              <CarouselItem key={i}>
                <div className="relative flex justify-center group">
                  <img
                    src={ciudad.src}
                    alt={ciudad.name}
                    className="w-full max-w-xl h-64 sm:h-72 md:h-80 lg:h-96 object-cover rounded-2xl shadow-lg transform transition-transform duration-500 group-hover:scale-105"
                  />
            
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-2xl transition-opacity duration-300">
                    <span className="text-white text-xl sm:text-2xl font-bold">{ciudad.name}</span>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-lg hover:scale-110 transition-transform duration-300" />
          <CarouselNext className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-lg hover:scale-110 transition-transform duration-300" />
        </Carousel>
      </div>

  
      <div className="flex justify-center mb-12">
        <div className="bg-white/70 backdrop-blur-md shadow-xl p-8 sm:p-12 rounded-3xl max-w-2xl text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
            Navegación entre ciudades estaticas y dinamicas
          </h1>
          <p className="mt-5 text-base sm:text-lg text-gray-600">
            Selecciona una ciudad y mira que tiene para ofrecerte.
          </p>
        </div>
      </div>
      <Lista/>

    
      <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
        <Link href="/Proyecto/ciudades">
          <Button className="px-6 py-3 shadow-lg hover:scale-105 transition-transform duration-300">
            Ciudades
          </Button>
        </Link>
        <Link href="/Proyecto/contacto">
          <Button className="px-6 py-3 shadow-lg hover:scale-105 transition-transform duration-300">
            Contacto
          </Button>
        </Link>
        <Link href="/">

          <Button className="px-6 py-3 shadow-lg hover:scale-105 transition-transform duration-300">
            Volver a la página principal
          </Button>
        </Link>
      </div>
    </div>
  );
}

          



