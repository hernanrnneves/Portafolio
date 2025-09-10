import React from 'react';
import '../assets/styles/Cursos.css';
function Cursos(){
    return (
        <section id="cursos">
  <h2>Cursos</h2>
  <div className="cursos-grid">
    <div className="curso">
      <h3>Curso de Análisis de Datos con Python</h3>
      <p>Realizado en DesafioLatam</p>
      <a href="/pdfs/Hernan Neves - 2025-08-26.pdf" target="_blank">
        <img src="/img/desafio.jpeg" alt="desafio" className="certificado-img" />
      </a>
    </div>
    <div className="curso">
      <h3>Curso de Python</h3>
      <p>Realizado en Santander OpenAcademy</p>
      <a href="/pdfs/508_hernan7.hrn@gmail.com.pdf" target="_blank">
        <img src="/img/santander.jpeg" alt="santander" className="certificado-img" />
      </a>
    </div>
  </div>
</section>
)
}
export default Cursos;