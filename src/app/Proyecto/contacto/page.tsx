'use client'

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Header from "@/components/Header";

export default function ContactoPage() {

  
  const [emails, setEmails] = useState([])
  const [nombres, setNombres] = useState([])
  const [mensajes, setMensajes] = useState([])

 
  const [email, setEmail] = useState("")
  const [nombre, setNombre] = useState("")
  const [mensaje, setMensaje] = useState("")

  const guardarDatos = () => {
    setEmails([...emails, email])
    setNombres([...nombres, nombre])
    setMensajes([...mensajes, mensaje])


    setEmail("")
    setNombre("")
    setMensaje("")

    console.log("Emails:", emails)
    console.log("Nombres:", nombres)
    console.log("Mensajes:", mensajes)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 p-6">

      <Header/>

      <h1 className="text-3xl font-bold mb-4">Contacto</h1>

      <Input 
        type="email" 
        placeholder="Email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full max-w-md"
      />

      <Input 
        type="text" 
        placeholder="Nombre" 
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="w-full max-w-md"
      />

      <Input 
        type="text" 
        placeholder="Mensaje de usuario" 
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
        className="w-full max-w-md"
      />

      <button
        onClick={guardarDatos}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md mt-4"
      >
        Enviar
      </button>

      <Link href="/Proyecto"><Button>Volver a la Pagina del proyecto</Button></Link>
    </div>
  )
}
