import React from 'react';

const CarsNewsCard = ({id, img, desc}) => {
  return (
    <div className="border-2 border-secondary rounded-md cursor-pointer" key={id}>
        <div className="w-full h-48">
        <img src={img} alt="imgs" className="w-full h-full object-cover"/>
        </div>
        <h3 className="font-semibold text-lg p-2">{desc}</h3>
    </div>
  );
};

export default CarsNewsCard;