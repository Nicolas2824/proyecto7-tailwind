import React from 'react';
import img from "../../assets/imgs/approach1.jpg";

const Approch = () => {
  return (
    <div className="flex flex-col-reverse justify-center md:flex-row items-center gap-5 mt-14">
        {/* contenido seccion */}
        <div className="w-full md:w-2/4 space-y-4">
            <h1 className="text-4xl font-bold">Nuestro Enfoque</h1>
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

        {/* img seccion */}
        <div className="w-full md:w-2/5">
            <img src={img} alt="imgs" className="rounded-lg" />
        </div>
    </div>
  );
};

export default Approch;