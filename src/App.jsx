import { useState } from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';


function App() {
  return (
    <>
    <Navbar brand="DevMarket"/>

    <Hero
      title="Aprendiendo FrameWorks"
      subtitle="Construyendo un componente dinamico"
    />

    <ProductCard
      imagen="url"
      titulo="Curso de React"
      descrip="Curso de React inicial para students"
      vistas="4.500"
    />
    </>

  );
}

export default App;

/*
saludar(nombre){
  return "Hola "+ nombre;
}
*/



