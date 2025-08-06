import React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import FeatureCard from './FeatureCard';


const Featured = () => {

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

const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    SlidesToScrool: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    arrows: false,
    responsive: [
        {
            breakpoint: 1023,
            settings: {
                slidesToShow: 3,
                SlidesToScrool: 3,
                infinite: true,
                dots: true,
            },
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 2,
                SlidesToScrool: 2,
                initialSlide: 2
            },
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
                SlidesToScrool: 1,
                initialSlide: 2
            },
        },
    ],
};

  return (
    <div className="container mt-14">
        <h1 className="font-bold text-4xl text-center">
            Coches <span className="text-primary">Destacados</span>
        </h1>

        <p className="text-center">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem ipsa!, nobis.
        </p>

        <div className="mt-8">
           <Slider {...settings}>
             {carsData.map((item) => (
                <FeatureCard
                key={item.id}
                img={item.img}
                name={item.name}
                price={item.price}
                />
             ))}
           </Slider>
        </div>
    </div>
  );
};

export default Featured;