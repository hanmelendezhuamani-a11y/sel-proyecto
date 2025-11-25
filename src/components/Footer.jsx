import React from 'react'
import appFirebase from './firebase';
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok, FaPinterestP } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6 md:px-16">
      {/* Suscripción */}
      <div className="text-center mb-10">
        <p className="text-lg mb-4">
          Suscríbete para recibir promociones y eventos exclusivos.
        </p>
        <div className="flex justify-center items-center border-b border-gray-500 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Correo electrónico"
            className="bg-black text-white w-full p-2 focus:outline-none placeholder-gray-400"
          />
          <button className="text-white text-2xl">→</button>
        </div>
      </div>

      {/* Enlaces */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-sm text-gray-300">
        {/* Atención al cliente */}
        <div>
          <h3 className="text-white font-semibold mb-4">Atención al cliente</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Formas de pago</a></li>
            <li><a href="#" className="hover:underline">Métodos de envío</a></li>
            <li><a href="#" className="hover:underline">Cambios & Devoluciones</a></li>
            <li><a href="#" className="hover:underline">Guía de tallas</a></li>
            <li><a href="#" className="hover:underline">Preguntas frecuentes (FAQ)</a></li>
            <li><a href="#" className="hover:underline">Contáctanos</a></li>
            <li><a href="#" className="hover:underline">Libro de Reclamaciones</a></li>
          </ul>
        </div>

        {/* Nosotros */}
        <div>
          <h3 className="text-white font-semibold mb-4">Nosotros</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Quiénes somos</a></li>
            <li><a href="#" className="hover:underline">Reviews de clientes</a></li>
            <li><a href="#" className="hover:underline">Nuestras tiendas</a></li>
            <li><a href="#" className="hover:underline">Ventas mayoristas</a></li>
            <li><a href="#" className="hover:underline">Trabaja con nosotros</a></li>
          </ul>
        </div>

        {/* Redes sociales */}
        <div className="flex flex-col justify-center items-center md:items-end space-y-4">
          <h3 className="text-white font-semibold">Síguenos</h3>
          <div className="flex space-x-5 text-xl">
            <a href="#" className="hover:text-gray-400"><FaFacebookF /></a>
            <a href="#" className="hover:text-gray-400"><FaYoutube /></a>
            <a href="#" className="hover:text-gray-400"><FaInstagram /></a>
            <a href="#" className="hover:text-gray-400"><FaTiktok /></a>
            <a href="#" className="hover:text-gray-400"><FaPinterestP /></a>
          </div>
        </div>
      </div>

      {/* Derechos */}
      <div className="mt-10 text-center text-xs text-gray-500 border-t border-gray-700 pt-6">
        © 2025 Sale. Todos los derechos reservados.
      </div>
    </footer>
  );
}
