import React from 'react'
import CarsCard from './CarsCard';

const OurCars = () => {

    const carsData = [
        {
           id:0,
           img: "/src/assets/imgs/car1.png",
           name: "Cadillac Escalade",
           price: "25,000",
        },
        {
           id:1,
           img: "/src/assets/imgs/car2.png",
           name: "BMW 3 SERIES",
           price: "55,000",
        },
        {
           id:2,
           img: "/src/assets/imgs/car3.png",
           name: "Mercedes-Benz SL550",
           price: "100,000",
        },
        {
           id:3,
           img: "/src/assets/imgs/car4.png",
           name: "BMW 7 SERIES",
           price: "75,000",
        },
        {
           id:4,
           img: "/src/assets/imgs/car5.png",
           name: "Mercedes-Benz AMG GT",
           price: "150,000",
        },
        {
           id:5,
           img: "/src/assets/imgs/car6.png",
           name: "Ranger Rover",
           price: "85,000",
        },
    ];

  return (
    <div className="container pt-24">
        <div>
            <h1 className="font-bold text-4xl text-center">Mejores <span className="text-primary">VEHÍCULOS</span></h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">
            {carsData.map((item) => (
                <div>
                    <CarsCard
                    key={item.id}
                    img={item.img}
                    name={item.name}
                    price={item.price}
                    />
                </div>
            ))}
        </div>
    </div>
  )
}

export default OurCars;