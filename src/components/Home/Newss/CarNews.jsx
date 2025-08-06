import React from 'react'
import Slider from 'react-slick';
import CarsNewsCard from './CarsNewsCard';

const CarNews = () => {

const newsData = [
    {
        id:0,
        img: "/src/assets/imgs/car-photo-news1.jpg",
        desc: "Equipado con la tecnología que necesitas para conquistar todo terreno, 4Runner es la SUV robusta que te invita a saciar tu sed de aventura."
    },
    {
        id:1,
        img: "/src/assets/imgs/car-photo-news2.jpg",
        desc: "BMW Serie 4 Cabrio M es la simbiosis perfecta de fuerza y diseño estético, combinada con la deportividad típica de BMW."
    },
    {
        id:2,
        img: "/src/assets/imgs/car-photo-news3.jpg",
        desc: "El superdeportivo híbrido enchufable con motor central de Aston Martin, con un rendimiento de auténtico hiperdeportivo. Integrado con tecnologías de Fórmula 1®."
    },
    {
        id:3,
        img: "/src/assets/imgs/car-photo-news4.jpg",
        desc: "Si decides comprar el sedán K3, conducirás con una vista clara de todos los datos que necesitas para facilitar tu experiencia de conducción."
    },
    {
        id:4,
        img: "/src/assets/imgs/car-photo-news5.jpg",
        desc: "El Range Rover en su versión blindada, con puertas blindadas y ventanas balísticas de grado militar para una protección garantizada."
    },
    {
        id:5,
        img: "/src/assets/imgs/car-photo-news6.jpg",
        desc: "Los 1.200 CV lo convierten en el coche de carretera más potente del Cavallino Rampante. Los 1050 kg de carga vertical lo aplastan contra el suelo"
    },
];

const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    SlidesToScrool: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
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
        <h1 className="font-bold text-4xl text-center">Noticias y Notificaciones sobre <span className="text-primary">Nuestros Vehículos</span></h1>

        <p className="text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Animi, accusantium?</p>

        <div className="mt-8">
            <Slider {...settings}>
            {newsData.map((item) => (
                <CarsNewsCard key={item.id} img={item.img} desc={item.desc}/>
            ))}
            </Slider>
        </div>
    </div>
  );
};

export default CarNews;