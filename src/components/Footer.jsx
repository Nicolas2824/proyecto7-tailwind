import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="mt-14 bg-secondary text-white">
        <div className="flex flex-col md:flex-row justify-between p-8 lg:px-28 md:px-16 px-5">
            <div className="w-full md:w-1/4">
                <h1 className="font-semibold text-2xl pb-4">WheelsDeal</h1>
                <p className="mb-2 text-sm">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                    Et ut sapiente perspiciatis dolores ullam voluptate impedit 
                    laboriosam modi reprehenderit amet.
                </p>
            </div>
            <div>
                <h1 className="font-semibold text-xl pb-4 pt-5 md:pt-0">Links de Páginas</h1>
                <div className="flex flex-col gap-2 font-medium">
                <Link to="/about" className="hover:text-primary transition duration-200 ease-linear">Sobre Nosotros</Link>
                <Link to="/cars" className="hover:text-primary transition duration-200 ease-linear">Vehículos</Link>
                <Link to="/services" className="hover:text-primary transition duration-200 ease-linear">Servicios</Link>
                </div>
            </div>
            
            <div>
                <h1 className="font-semibold text-xl pb-4 pt-5 md:pt-0">Coches de segunda mano</h1>
                <div className="flex flex-col gap-2 font-medium">
                <Link to="/" className="hover:text-primary transition duration-200 ease-linear">Toyota Camry</Link>
                <Link to="/" className="hover:text-primary transition duration-200 ease-linear">Chevrolet Corvette</Link>
                <Link to="/" className="hover:text-primary transition duration-200 ease-linear">Volkswagen Golf</Link>
                <Link to="/" className="hover:text-primary transition duration-200 ease-linear">Nissan Rogue</Link>
                </div>
            </div>

            <div>
                <h1 className="font-semibold text-xl pb-4 pt-5 md:pt-0">Saber más</h1>
                <div className="flex flex-col gap-2 font-medium">
                <Link to="/" className="hover:text-primary transition duration-200 ease-linear">Atención al Cliente</Link>
                <Link to="/" className="hover:text-primary transition duration-200 ease-linear">Búsqueda y Filtros</Link>
                <Link to="/" className="hover:text-primary transition duration-200 ease-linear">Método de pago</Link>
                <Link to="/" className="hover:text-primary transition duration-200 ease-linear">Servicio de entrega</Link>
                </div>
            </div>
        </div>
        <div>
            <p className="text-center py-4">
                @copyright developed by
                <span className="text-primary font-semibold mx-2">Nicolás</span>
                | Todos los derechos reservados
            </p>
        </div>
    </footer>
  );
};

export default Footer;