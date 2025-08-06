import React from 'react';
import fondo from "../../../assets/imgs/fondo2.jpg";

const OurMission = () => {
  return (
    <div className="container my-10">
      <div>
        <h1 className="font-bold text-4xl text-center">Nuestra <span className="text-primary">Mision</span></h1>
      </div>

      <div className="flex flex-col justify-center md:flex-row items-center gap-5 mt-8">
        {/* seccion img */}
        <div className="w-full md:w-2/4">
          <img src={fondo} alt="img" className="rounded-lg" />
        </div>

        {/* seccion contenedor */}
        <div className="w-full md:w-2/4 space-y-4">
          <h1 className="font-bold text-primary text-lg lg:text-3xl">Crear una comunidad donde cada viaje sea extraordinario.</h1>
          <h2 className="font-semibold text-lg lg:text-2xl">
            Satisfacer a nuestros clientes para ser la empresa N°1 en vestas de vehículos.
          </h2>
          <p className="text-sm lg:text-base">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem, sunt?
          </p>
          <p className="text-sm lg:text-base">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem, 
            voluptate! In, perferendis nihil. Cupiditate a dolor eos eum molestiae 
            consequuntur vel velit expedita ut, doloremque voluptatem? Commodi nostrum 
            fugit veritatis!
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurMission;