'use client';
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

export default function ProyectoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200">
      
 
<Header/>

      <main className="pt-32 px-4">

      
        <div className="flex justify-center mb-12">
          <div className="bg-white/70 backdrop-blur-md shadow-xl p-8 sm:p-12 rounded-3xl max-w-2xl text-center">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800">
              Página del Proyecto
            </h1>
            <p className="mt-5 text-base sm:text-lg text-gray-600">
              Esta es la página Proyecto funcionando correctamente.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto overflow-hidden mb-12">
          <Carousel className="rounded-3xl shadow-2xl bg-white/20 backdrop-blur p-4">
            <CarouselContent className="p-4 gap-6">
              
              {[
                { src: "/pro6.jpg", alt: "City" },
                { src: "/pro.avif", alt: "City" },
                { src: "/pro2.jpg", alt: "City" },
                { src: "/pro3.jpg", alt: "City" },
                { src: "/pro4.jpg", alt: "City" },
                { src: "/pro5.webp", alt: "City" },
              ].map((img, i) => (
                <CarouselItem key={i}>
                  <div className="flex justify-center">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full max-w-xl h-64 sm:h-72 md:h-80 lg:h-96 object-cover rounded-2xl shadow-lg hover:scale-[1.05] transition-transform duration-500"
                    />
                  </div>
                </CarouselItem>
              ))}

            </CarouselContent>
            <CarouselPrevious className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-lg hover:scale-110 transition-transform duration-300" />
            <CarouselNext className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-lg hover:scale-110 transition-transform duration-300" />
          </Carousel>
        </div>

       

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
      </main>
    </div>
  );
}