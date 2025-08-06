import React from 'react';

const CarsCard = ({id, img, name, price}) => {
  return (
    <div className="border-2 border-secondary bg-slate-100 text-black rounded-xl mb-2 cursor-pointer" key={id}>
      <div className="w-full h-48">
        <img src={img} alt="imgs" className="w-full h-full object-cover" />
        </div>
        <h1 className="font-bold text-xl pl-5 text-primary">{name}</h1>
        <p className="pl-5 pb-4">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quaerat, ducimus?
        </p>
        <div className="flex justify-between px-6 pb-2">
            <h3 className="font-semibold text-xl">{price}</h3>
            <button className="bg-secondary text-white text-base md:text-lg px-2 md:px-3 py-1 rounded-md hover:bg-primary transition duration-200 ease-linear">Reserva Ahora</button>
        </div>
    </div>
  )
}

export default CarsCard;