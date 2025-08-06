import React from 'react'
import { FaCar } from 'react-icons/fa';
import { GiCarWheel } from 'react-icons/gi';
import { IoSettings } from 'react-icons/io5';
import { MdDesignServices } from 'react-icons/md';
import { SiCoronaengine, SiGoogleearthengine } from 'react-icons/si';
import ServiceCard from './ServiceCard';

const OurServices = () => {

    const icon1= <GiCarWheel className="text-green-500 mx-auto" size={48} />
    const icon2= <SiGoogleearthengine className="text-green-500 mx-auto" size={48} />
    const icon3= <MdDesignServices className="text-green-500 mx-auto" size={48} />
    const icon4= <IoSettings className="text-green-500 mx-auto" size={48} />
    const icon5= <FaCar className="text-green-500 mx-auto" size={48} />
    const icon6= <SiCoronaengine className="text-green-500 mx-auto" size={48} />

  return (
    <div className="container pt-24">
        <div>
            <h1 className="font-bold text-4xl text-center">Nuestros <span className="text-primary">SERVICIOS</span></h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 gap-5">
            <ServiceCard icon={icon1} title="Neumáticos y repuestos"/>
            <ServiceCard icon={icon2} title="Sistemas de calidad"/>
            <ServiceCard icon={icon3} title="Mantenimiento de Vehículos"/>
            <ServiceCard icon={icon4} title="Reparaciones"/>
            <ServiceCard icon={icon5} title="Servicio de carroceria"/>
            <ServiceCard icon={icon6} title="Mantenimiento del motor"/>
        </div>
    </div>
  );
};

export default OurServices;