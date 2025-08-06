import React from 'react';
import img from "../../assets/imgs/vision1.jpg";

const Vision = () => {
  return (
    <div className="flex flex-col justify-center md:flex-row items-center gap-5 mt-16">
        {/* seccion img */}
        <div className="w-full md:w-2/5">
            <img src={img} alt="img" className="rounded-lg" />
        </div>

        {/* seccion contenido */}
        <div className="w-full md:w-2/4 space-y-4">
            <h1 className="text-4xl font-bold">Nuestra Visión</h1>
            <h2 className="font-semibold text-lg lg:text-2xl">
                Ofrecer a nuestros clientes vehículos de calidad, fidelizarlos a través de ofertas únicas e 
                inspirarlos a invitar a potenciales clientes a nuestra empresa.
            </h2>
            <p className="text-sm lg:text-base">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum, odit.</p>
            <p className="text-sm lg:text-base">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sequi, accusantium 
                saepe ea officia aspernatur doloremque iure totam illo laudantium suscipit 
                aliquid quae sit quo excepturi voluptates porro explicabo earum 
                eius!
            </p>
        </div>
    </div>
  );
};

export default Vision;