import { useState } from 'react'
import Hero from './components/sections/Hero';
import Productos from './components/screens/Products';
import Navbar from './components/layout/Navbar';
import Contacto from './components/screens/Contacto';
import { BrowserRouter, Route, Router, Routes, useLocation } from 'react-router-dom';


// functions 
function NavigationWrapper({brand}){
  const location = useLocation();

  // Si la ruta es '/contacto' no renderiza
  if (location.pathname === '/contacto'){
    return null;
  }
  return <Navbar brand={brand}/>
}




function App() {
  return (
    <BrowserRouter>
      <Navbar brand="My React Web"/>
      <Routes>
        <Route path="/" element={
          <> 
            <Hero/>
            <Productos/> 
          </>
          }>
        </Route>
        <Route path='/contacto' element={<Contacto/>}></Route>
      
      </Routes>
    
    </BrowserRouter>



  );
}

export default App;


