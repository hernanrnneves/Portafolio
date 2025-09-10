import React from 'react';
import '../assets/styles/Proyectos.css';

function Proyectos(){
    return (
<section id="proyectos">
    <h2>Proyectos</h2>
    <div className="proyecto">
      <h3>Proyecto 1</h3>
      <p>Juego de pokemon, realizado con PHP-React</p>
      <a href="https://github.com/tuusuario/proyecto1" target="_blank">Ver en GitHub</a>
    </div>
    <div className="proyecto">
      <h3>Proyecto 2</h3>
      <p>Sistema en PHP y MySQL para gestión de stock.</p>
      <a href="https://github.com/tuusuario/proyecto2" target="_blank">Ver en GitHub</a>
    </div>
  </section>
)
}
export default Proyectos;