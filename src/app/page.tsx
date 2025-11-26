'use client';
import Boton from '@/components/Boton';
import Card from '@/components/Card';
import Header from '@/components/Header';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import React from 'react';

export default function HOME() {
  const imagenes = [
    { src: "/6.jpg", alt: "Gustos" },
    { src: "/1.jpeg", alt: "Yo serio" },
    { src: "/2.jpeg", alt: "Yo por segunda vez" },
    { src: "/3.jpeg", alt: "Yo avatar" },
    { src: "/4.jpeg", alt: "Yo de nuevo" },
    { src: "/5.jpg", alt: "Otra vez yo" },
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-gray-100 to-gray-300 flex flex-col items-center justify-center px-4 py-12">
      <Header/>

      <div className="mb-12 w-full flex justify-center">
        <Card className="shadow-2xl rounded-3xl" />
      </div>


      <div className="w-full max-w-6xl h-[60vh] flex items-center justify-center mb-12">
        <Carousel className="w-full h-full rounded-3xl shadow-2xl bg-white/20 backdrop-blur p-4">
          <CarouselContent className="h-full p-4 gap-6 flex items-center">
            {imagenes.map((img, i) => (
              <CarouselItem key={i}>
                <div className="relative w-full h-full flex justify-center group">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-64 sm:h-80 md:h-96 lg:h-[60vh] object-cover rounded-2xl shadow-lg transform transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 rounded-2xl flex items-center justify-center transition-opacity duration-300">
                    <span className="text-white text-lg sm:text-2xl font-bold">{img.alt}</span>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="absolute top-1/2 left-2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-lg hover:scale-110 transition-transform duration-300" />
          <CarouselNext className="absolute top-1/2 right-2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow-lg hover:scale-110 transition-transform duration-300" />
        </Carousel>
      </div>


      <div className="flex justify-center">
        <Boton className="shadow-xl hover:scale-105 transition-transform duration-300" />
      </div>

    </div>
  );
}
