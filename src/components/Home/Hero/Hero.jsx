import React from 'react';
import img from "../../../assets/imgs/car-photo-fondo.jpg";

const Hero = () => {
    return (
        <div className="bg-black text-white">
            <div className="h-screen container flex flex-col justify-center md:flex-row items-center">
                {/* contenido seccion */}
                <div className="w-full md:w-2/4 space-y-5 mt-10">
                    <h1 className="text-4xl lg:text-6xl font-bold leading-tight">Encuentra tu coche perfecto hoy</h1>
                    <p className="text-lg lg:text-2xl font-medium">Mas de 1000+ nuevos vehículos disponibles</p>
                    <p className="text-sm lg:text-base">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        In reprehenderit nulla perferendis facilis?
                        Lorem, ipsum dolor.
                    </p>

                    <div className="flex gap-8">
                        <button className="bg-primary py-1 px-4 rounded-md hover:scale-95 transition duration-150">Explorar más</button>
                        <button className="border-2 border-primary py-1 px-4 rounded-md hover:bg-primary transition duration-200 ease-linear">Ver catálogo</button>
                    </div>
                </div>

                {/* seccion imgs */}
                <div className="w-full md:w-2/4 mt-4">
                    <img src={img} alt="imgs" />
                </div>
            </div>
        </div>
    );
};

export default Hero;