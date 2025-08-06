import React from 'react'
import Vision from './Vision';
import Approch from './Approch';
import Footer from '../Footer';

const AboutUs = () => {
  return (
    <div className="container pt-24">
        <div>
            <h1 className="font-bold text-4xl text-center">Sobre <span className="text-primary">NOSOTROS</span></h1>
        </div>

        <Vision/>
        <Approch/>
        <Footer/>
    </div>
  );
};

export default AboutUs;