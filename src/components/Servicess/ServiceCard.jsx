import React from 'react';

const ServiceCard = ({icon, title}) => {
  return (
    <div className="text-center p-8 space-y-4 bg-slate-100 border-2 border-secondary hover:bg-secondary hover:text-white transition duration-300 ease-in-out rounded-md cursor-pointer">
        <p>{icon}</p>
        <h1 className="text-primary text-3xl font-bold">{title}</h1>
        <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad facilis 
            repellat vel molestias provident eaque, nihil a aut, ratione mollitia 
            veritatis non nulla maxime adipisci, dolor recusandae accusamus nobis 
            amet!
        </p>
    </div>
  );
};

export default ServiceCard;