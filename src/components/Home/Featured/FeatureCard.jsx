import React from 'react';

const FeatureCard = ({ id, img, name, price }) => {
    return (
        <div className="border-2 border-secondary bg-slate-100 text-black rounded-xl mb-2 cursor-pointer hover:scale-95 hover:bg-slate-200 transition duration-200 ease-linear" key={id}>
            <div className="w-full h-48">
                <img src={img} alt="img" className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col justify-center items-center">
                <h1 className="font-semibold text-xl text-primary pt-2">{name}</h1>
                <div className="flex gap-10 pt-2">
                    <h2 className="font-weight text-lg">A partir de ${price}</h2>
                </div>
            </div>
        </div>
    );
};

export default FeatureCard;